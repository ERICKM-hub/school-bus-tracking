const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  bus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bus',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  boarding: {
    scannedAt: Date,
    location: {
      lat: Number,
      lng: Number
    },
    method: {
      type: String,
      enum: ['fingerprint', 'facial', 'manual', 'rfid'],
      required: true
    },
    verified: {
      type: Boolean,
      default: false
    }
  },
  alighting: {
    scannedAt: Date,
    location: {
      lat: Number,
      lng: Number
    },
    method: {
      type: String,
      enum: ['fingerprint', 'facial', 'manual', 'rfid']
    },
    verified: {
      type: Boolean,
      default: false
    }
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late', 'early_departure'],
    default: 'present'
  },
  notes: String
}, {
  timestamps: true
});

// Compound index for efficient queries
attendanceSchema.index({ student: 1, date: 1 });
attendanceSchema.index({ bus: 1, date: 1 });

module.exports = mongoose.model('Attendance', attendanceSchema);
