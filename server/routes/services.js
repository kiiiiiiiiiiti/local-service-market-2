const express = require('express');
const { body } = require('express-validator');
const Service = require('../models/Service');
const User = require('../models/User');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// @route   GET /api/services
// @desc    Get all services with optional filtering
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, provider, search, minPrice, maxPrice } = req.query;
    
    let query = { isActive: true };
    
    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Filter by provider
    if (provider) {
      query.provider = provider;
    }
    
    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }
    
    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const services = await Service.find(query)
      .populate('provider', 'name avatar rating reviewCount location')
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/services/:id
// @desc    Get service by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('provider', 'name avatar rating reviewCount location bio');
    
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    
    res.json(service);
  } catch (error) {
    console.error('Get service error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/services
// @desc    Create a new service (providers only)
// @access  Private
router.post('/', [
  auth,
  body('title').notEmpty().withMessage('Service title is required'),
  body('description').notEmpty().withMessage('Service description is required'),
  body('category').isIn(['House Cleaning', 'Plumbing', 'Photography', 'Tutoring', 'Beauty & Wellness', 'Technology', 'Automotive', 'Creative Services']).withMessage('Invalid category'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('duration').notEmpty().withMessage('Service duration is required'),
  validate
], async (req, res) => {
  try {
    // Check if user is a provider
    const user = await User.findById(req.user.id);
    if (user.userType !== 'provider') {
      return res.status(403).json({ message: 'Only providers can create services' });
    }
    
    const { title, description, category, price, priceType, duration, tags, requirements } = req.body;
    
    const service = new Service({
      provider: req.user.id,
      title,
      description,
      category,
      price,
      priceType: priceType || 'hourly',
      duration,
      tags: tags || [],
      requirements: requirements || []
    });
    
    await service.save();
    
    const populatedService = await Service.findById(service._id)
      .populate('provider', 'name avatar rating reviewCount');
    
    res.json(populatedService);
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/services/:id
// @desc    Update a service (provider who owns the service only)
// @access  Private
router.put('/:id', [
  auth,
  body('title').optional().notEmpty().withMessage('Service title cannot be empty'),
  body('description').optional().notEmpty().withMessage('Service description cannot be empty'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  validate
], async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    
    // Check if user owns the service
    if (service.provider.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this service' });
    }
    
    const { title, description, price, duration, tags, requirements, isActive } = req.body;
    
    // Update fields
    if (title) service.title = title;
    if (description) service.description = description;
    if (price) service.price = price;
    if (duration) service.duration = duration;
    if (tags) service.tags = tags;
    if (requirements) service.requirements = requirements;
    if (typeof isActive === 'boolean') service.isActive = isActive;
    
    await service.save();
    
    const updatedService = await Service.findById(service._id)
      .populate('provider', 'name avatar rating reviewCount');
    
    res.json(updatedService);
  } catch (error) {
    console.error('Update service error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/services/:id
// @desc    Delete a service (provider who owns the service only)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    
    // Check if user owns the service
    if (service.provider.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this service' });
    }
    
    await service.remove();
    
    res.json({ message: 'Service removed' });
  } catch (error) {
    console.error('Delete service error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/services/provider/my-services
// @desc    Get all services for the authenticated provider
// @access  Private
router.get('/provider/my-services', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.userType !== 'provider') {
      return res.status(403).json({ message: 'Only providers can access this route' });
    }
    
    const services = await Service.find({ provider: req.user.id })
      .populate('provider', 'name avatar')
      .sort({ createdAt: -1 });
    
    res.json(services);
  } catch (error) {
    console.error('Get my services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
