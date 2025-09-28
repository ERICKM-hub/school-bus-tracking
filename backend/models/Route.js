const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  routeNumber: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  bus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bus'
  },
  stops: [{
    sequence: Number,
    location: {
      name: String,
      address: String,
      coordinates: {
        lat: Number,
        lng: Number
      }
    },
    estimatedArrival: String,
    students: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    }]
  }],
  schedule: {
    morning: {
      startTime: String,
      endTime: String
    },
    afternoon: {
      startTime: String,
      endTime: String
    }
  },
  geofence: {
    type: {
      type: String,
      enum: ['Polygon'],
      default: 'Polygon'
    },
    coordinates: {
      type: [[[Number]]], // Array of arrays of arrays of numbers
      required: true
    }
  },
  totalDistance: Number, // in kilometers
  estimatedDuration: Number, // in minutes
  isActive: {
    type: Boolean,
    default: true
  },
  alerts: [{
    type: {
      type: String,
      enum: ['delay', 'cancellation', 'route_change']
    },
    message: String,
    severity: String,
    timestamp: Date,
    duration: Number // estimated delay in minutes
  }]
}, {
  timestamps: true
});

// Geospatial index for geofencing
routeSchema.index({ 'geofence': '2dsphere' });

module.exports = mongoose.model('Route', routeSchema);
