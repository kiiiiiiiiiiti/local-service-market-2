const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Service title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Service description is required'],
    maxlength: 1000
  },
  category: {
    type: String,
    enum: ['House Cleaning', 'Plumbing', 'Photography', 'Tutoring', 'Beauty & Wellness', 'Technology', 'Automotive', 'Creative Services'],
    required: [true, 'Service category is required']
  },
  price: {
    type: Number,
    required: [true, 'Service price is required'],
    min: [0, 'Price cannot be negative']
  },
  priceType: {
    type: String,
    enum: ['hourly', 'fixed', 'session'],
    default: 'hourly'
  },
  duration: {
    type: String,
    required: [true, 'Service duration is required']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  images: [{
    type: String
  }],
  tags: [{
    type: String,
    trim: true
  }],
  requirements: [{
    type: String,
    trim: true
  }],
  cancellationPolicy: {
    type: String,
    default: '24 hours notice required for cancellation'
  }
}, {
  timestamps: true
});

// Index for better search performance
serviceSchema.index({ category: 1, isActive: 1 });
serviceSchema.index({ provider: 1, isActive: 1 });

module.exports = mongoose.model('Service', serviceSchema);
