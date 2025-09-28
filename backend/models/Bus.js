const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  busNumber: {
    type: String,
    required: true,
    unique: true
  },
  licensePlate: {
    type: String,
    required: true,
    unique: true
  },
  capacity: {
    type: Number,
    required: true
  },
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  currentLocation: {
    lat: Number,
    lng: Number,
    timestamp: Date,
    speed: Number,
    heading: Number
  },
  route: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Route'
  },
  currentStudents: [{
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    boardedAt: Date,
    scannedBy: String // 'fingerprint', 'face', 'manual'
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance', 'offline'],
    default: 'active'
  },
  lastMaintenance: Date,
  nextMaintenance: Date,
  locationHistory: [{
    lat: Number,
    lng: Number,
    timestamp: Date,
    speed: Number
  }],
  alerts: [{
    type: {
      type: String,
      enum: ['speeding', 'route_deviation', 'maintenance', 'emergency']
    },
    message: String,
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical']
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    resolved: {
      type: Boolean,
      default: false
    }
  }]
}, {
  timestamps: true
});

// Index for geospatial queries
busSchema.index({ 'currentLocation': '2dsphere' });

module.exports = mongoose.model('Bus', busSchema);
