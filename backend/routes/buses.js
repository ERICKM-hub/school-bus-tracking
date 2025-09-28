const express = require('express');
const Bus = require('../models/Bus');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all buses
router.get('/', auth, async (req, res) => {
  try {
    const buses = await Bus.find().populate('driver route currentStudents.student');
    res.json(buses);
  } catch (error) {
    console.error('Get buses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get bus by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id).populate('driver route currentStudents.student');
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }
    res.json(bus);
  } catch (error) {
    console.error('Get bus error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update bus location (Driver only)
router.post('/:id/location', auth, authorize('driver'), async (req, res) => {
  try {
    const { lat, lng, speed, heading } = req.body;
    const bus = await Bus.findByIdAndUpdate(
      req.params.id,
      {
        currentLocation: {
          lat,
          lng,
          timestamp: new Date(),
          speed: speed || 0,
          heading: heading || 0
        },
        $push: {
          locationHistory: {
            lat,
            lng,
            timestamp: new Date(),
            speed: speed || 0
          }
        }
      },
      { new: true }
    ).populate('driver route currentStudents.student');

    // Broadcast location update via WebSocket would happen here
    // This is handled in the server.js WebSocket connection

    res.json(bus);
  } catch (error) {
    console.error('Update bus location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Student boarding (Driver only)
router.post('/:id/board', auth, authorize('driver'), async (req, res) => {
  try {
    const { studentId, method } = req.body; // method: 'fingerprint', 'facial', 'manual'
    
    const bus = await Bus.findById(req.params.id);
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    // Check if student is already on board
    const existingStudent = bus.currentStudents.find(s => s.student.toString() === studentId);
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already on board' });
    }

    // Add student to current students
    bus.currentStudents.push({
      student: studentId,
      boardedAt: new Date(),
      scannedBy: method
    });

    await bus.save();

    // Create attendance record
    const Attendance = require('../models/Attendance');
    const attendance = new Attendance({
      student: studentId,
      bus: bus._id,
      date: new Date().toISOString().split('T')[0],
      boarding: {
        scannedAt: new Date(),
        location: bus.currentLocation,
        method: method,
        verified: true
      },
      status: 'present'
    });

    await attendance.save();

    // Send notification to parent (in real system)
    res.json({ 
      message: 'Student boarded successfully',
      bus: await bus.populate('currentStudents.student')
    });
  } catch (error) {
    console.error('Student boarding error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Student alighting (Driver only)
router.post('/:id/alight', auth, authorize('driver'), async (req, res) => {
  try {
    const { studentId, method } = req.body;
    
    const bus = await Bus.findById(req.params.id);
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    // Remove student from current students
    bus.currentStudents = bus.currentStudents.filter(s => s.student.toString() !== studentId);
    await bus.save();

    // Update attendance record
    const Attendance = require('../models/Attendance');
    const today = new Date().toISOString().split('T')[0];
    const attendance = await Attendance.findOne({
      student: studentId,
      bus: bus._id,
      date: today
    });

    if (attendance) {
      attendance.alighting = {
        scannedAt: new Date(),
        location: bus.currentLocation,
        method: method,
        verified: true
      };
      await attendance.save();
    }

    res.json({ message: 'Student alighted successfully' });
  } catch (error) {
    console.error('Student alighting error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
