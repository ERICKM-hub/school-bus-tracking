const express = require('express');
const Student = require('../models/Student');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all students
router.get('/', auth, async (req, res) => {
  try {
    const students = await Student.find().populate('parent assignedBus');
    res.json(students);
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get student by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('parent assignedBus');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    console.error('Get student error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create student (Admin only)
router.post('/', auth, authorize('admin'), async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    console.error('Create student error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update student
router.put('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('parent assignedBus');
    
    res.json(student);
  } catch (error) {
    console.error('Update student error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Biometric verification simulation
router.post('/:id/verify-biometric', auth, async (req, res) => {
  try {
    const { method, data } = req.body; // method: 'fingerprint' or 'facial', data: simulated biometric data
    
    // In a real system, this would verify against stored biometric templates
    // For demo purposes, we'll simulate successful verification
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Simulate biometric verification (always success for demo)
    const verificationResult = {
      success: true,
      studentId: student._id,
      studentName: student.name,
      method: method,
      confidence: 0.95, // simulated confidence score
      timestamp: new Date()
    };

    res.json(verificationResult);
  } catch (error) {
    console.error('Biometric verification error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
