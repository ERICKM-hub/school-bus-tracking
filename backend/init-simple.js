const mongoose = require('mongoose');

async function initDB() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/school-bus-tracking');
    console.log('Connected to MongoDB!');
    
    // Import models
    const User = require('./models/User');
    const Student = require('./models/Student');
    const Bus = require('./models/Bus');
    
    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    await Bus.deleteMany({});
    
    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@school.com',
      password: 'password',
      role: 'admin',
      phone: '1234567890'
    });
    await admin.save();
    
    console.log('Database initialized successfully!');
    console.log('Admin account: admin@school.com / password');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

initDB();
