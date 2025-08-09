const express = require('express');
const User = require('../models/User');
const Service = require('../models/Service');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/providers
// @desc    Get all providers with optional filtering
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, location, minRating, maxPrice, search } = req.query;
    
    let query = { userType: 'provider', isActive: true };
    
    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Filter by location (case-insensitive search)
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    // Filter by minimum rating
    if (minRating) {
      query.rating = { $gte: parseFloat(minRating) };
    }
    
    // Filter by maximum hourly rate
    if (maxPrice) {
      query.hourlyRate = { $lte: parseFloat(maxPrice) };
    }
    
    // Search by name or bio
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { bio: { $regex: search, $options: 'i' } }
      ];
    }
    
    const providers = await User.find(query)
      .select('-password')
      .sort({ rating: -1, reviewCount: -1 })
      .limit(50);
    
    res.json(providers);
  } catch (error) {
    console.error('Get providers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/providers/featured
// @desc    Get featured providers (highly rated and verified)
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const providers = await User.find({
      userType: 'provider',
      isActive: true,
      isVerified: true,
      rating: { $gte: 4.5 }
    })
    .select('-password')
    .sort({ rating: -1, reviewCount: -1 })
    .limit(6);
    
    res.json(providers);
  } catch (error) {
    console.error('Get featured providers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/providers/:id
// @desc    Get provider by ID with their services
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const provider = await User.findById(req.params.id)
      .select('-password');
    
    if (!provider || provider.userType !== 'provider') {
      return res.status(404).json({ message: 'Provider not found' });
    }
    
    // Get provider's services
    const services = await Service.find({
      provider: req.params.id,
      isActive: true
    });
    
    res.json({
      provider,
      services
    });
  } catch (error) {
    console.error('Get provider error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Provider not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/providers/:id/services
// @desc    Get all services for a specific provider
// @access  Public
router.get('/:id/services', async (req, res) => {
  try {
    const services = await Service.find({
      provider: req.params.id,
      isActive: true
    }).populate('provider', 'name avatar rating reviewCount');
    
    res.json(services);
  } catch (error) {
    console.error('Get provider services error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/providers/categories
// @desc    Get all available service categories
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = [
      'House Cleaning',
      'Plumbing', 
      'Photography',
      'Tutoring',
      'Beauty & Wellness',
      'Technology',
      'Automotive',
      'Creative Services'
    ];
    
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
