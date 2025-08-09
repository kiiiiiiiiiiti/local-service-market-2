const express = require('express');
const { body } = require('express-validator');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', [
  auth,
  body('serviceId').notEmpty().withMessage('Service ID is required'),
  body('scheduledDate').isISO8601().withMessage('Valid scheduled date is required'),
  body('scheduledTime').notEmpty().withMessage('Scheduled time is required'),
  body('serviceDetails').optional().isLength({ max: 1000 }).withMessage('Service details cannot exceed 1000 characters'),
  validate
], async (req, res) => {
  try {
    const { serviceId, scheduledDate, scheduledTime, serviceDetails, customerNotes } = req.body;
    
    // Get the service
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    
    // Check if service is active
    if (!service.isActive) {
      return res.status(400).json({ message: 'Service is not available' });
    }
    
    // Check if user is a customer
    const user = await User.findById(req.user.id);
    if (user.userType !== 'customer') {
      return res.status(403).json({ message: 'Only customers can create bookings' });
    }
    
    // Check if customer is trying to book their own service
    if (service.provider.toString() === req.user.id) {
      return res.status(400).json({ message: 'Cannot book your own service' });
    }
    
    // Calculate total amount (for now, just use service price)
    const totalAmount = service.price;
    
    const booking = new Booking({
      customer: req.user.id,
      provider: service.provider,
      service: serviceId,
      scheduledDate: new Date(scheduledDate),
      scheduledTime,
      totalAmount,
      serviceDetails,
      customerNotes
    });
    
    await booking.save();
    
    const populatedBooking = await Booking.findById(booking._id)
      .populate('customer', 'name avatar')
      .populate('provider', 'name avatar')
      .populate('service', 'title price duration');
    
    res.json(populatedBooking);
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings
// @desc    Get user's bookings (customer or provider)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { status, role } = req.query;
    const user = await User.findById(req.user.id);
    
    let query = {};
    
    if (user.userType === 'customer') {
      query.customer = req.user.id;
    } else if (user.userType === 'provider') {
      query.provider = req.user.id;
    }
    
    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }
    
    const bookings = await Booking.find(query)
      .populate('customer', 'name avatar phone')
      .populate('provider', 'name avatar phone')
      .populate('service', 'title price duration category')
      .sort({ scheduledDate: -1 });
    
    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customer', 'name avatar phone location')
      .populate('provider', 'name avatar phone location')
      .populate('service', 'title price duration category description');
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Check if user is authorized to view this booking
    const user = await User.findById(req.user.id);
    if (booking.customer._id.toString() !== req.user.id && 
        booking.provider._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }
    
    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status (provider can confirm/reject, both can cancel)
// @access  Private
router.put('/:id/status', [
  auth,
  body('status').isIn(['confirmed', 'rejected', 'cancelled', 'in-progress', 'completed']).withMessage('Invalid status'),
  body('notes').optional().isLength({ max: 500 }).withMessage('Notes cannot exceed 500 characters'),
  validate
], async (req, res) => {
  try {
    const { status, notes } = req.body;
    
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    const user = await User.findById(req.user.id);
    
    // Check authorization
    if (booking.customer.toString() !== req.user.id && 
        booking.provider.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this booking' });
    }
    
    // Update status based on user role and current status
    if (status === 'cancelled') {
      booking.status = 'cancelled';
      booking.cancelledBy = user.userType;
      booking.cancellationDate = new Date();
      if (notes) booking.cancellationReason = notes;
    } else if (status === 'completed') {
      booking.status = 'completed';
      booking.completedDate = new Date();
      if (notes) booking.providerNotes = notes;
    } else if (status === 'confirmed' || status === 'rejected') {
      // Only provider can confirm/reject
      if (user.userType !== 'provider' || booking.provider.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Only the provider can confirm or reject bookings' });
      }
      booking.status = status;
      if (notes) booking.providerNotes = notes;
    } else if (status === 'in-progress') {
      // Only provider can mark as in-progress
      if (user.userType !== 'provider' || booking.provider.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Only the provider can mark booking as in-progress' });
      }
      booking.status = status;
      if (notes) booking.providerNotes = notes;
    }
    
    await booking.save();
    
    const updatedBooking = await Booking.findById(booking._id)
      .populate('customer', 'name avatar phone')
      .populate('provider', 'name avatar phone')
      .populate('service', 'title price duration');
    
    res.json(updatedBooking);
  } catch (error) {
    console.error('Update booking status error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/bookings/:id/review
// @desc    Add a review to a completed booking (customers only)
// @access  Private
router.post('/:id/review', [
  auth,
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('review').isLength({ min: 10, max: 1000 }).withMessage('Review must be between 10 and 1000 characters'),
  validate
], async (req, res) => {
  try {
    const { rating, review } = req.body;
    
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Check if user is the customer
    if (booking.customer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Only the customer can review this booking' });
    }
    
    // Check if booking is completed
    if (booking.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }
    
    // Check if already reviewed
    if (booking.rating) {
      return res.status(400).json({ message: 'Booking has already been reviewed' });
    }
    
    booking.rating = rating;
    booking.review = review;
    booking.reviewDate = new Date();
    
    await booking.save();
    
    // Update provider's average rating
    const provider = await User.findById(booking.provider);
    const providerBookings = await Booking.find({
      provider: booking.provider,
      rating: { $exists: true }
    });
    
    const totalRating = providerBookings.reduce((sum, b) => sum + b.rating, 0);
    const averageRating = totalRating / providerBookings.length;
    
    provider.rating = Math.round(averageRating * 10) / 10; // Round to 1 decimal
    provider.reviewCount = providerBookings.length;
    await provider.save();
    
    const updatedBooking = await Booking.findById(booking._id)
      .populate('customer', 'name avatar')
      .populate('provider', 'name avatar')
      .populate('service', 'title');
    
    res.json(updatedBooking);
  } catch (error) {
    console.error('Add review error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
