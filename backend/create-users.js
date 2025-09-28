const mongoose = require('mongoose');
const User = require('./models/User');

async function createUsers() {
  try {
    await mongoose.connect('mongodb://localhost:27017/school-bus-tracking');
    console.log('Connected to MongoDB');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create admin user
    const admin = new User({
      name: 'School Administrator',
      email: 'admin@school.edu',
      password: 'Admin123!', // Will be hashed automatically
      role: 'admin',
      phone: '+1-555-0101'
    });

    // Create parent user
    const parent = new User({
      name: 'Sarah Johnson',
      email: 'parent@family.com',
      password: 'Parent123!',
      role: 'parent', 
      phone: '+1-555-0102'
    });

    // Create driver user
    const driver = new User({
      name: 'Mike Driver',
      email: 'driver@school.edu',
      password: 'Driver123!',
      role: 'driver',
      phone: '+1-555-0103'
    });

    await admin.save();
    await parent.save();
    await driver.save();

    console.log('✓ Users created successfully!');
    console.log('');
    console.log('=== TEST ACCOUNTS ===');
    console.log('Admin:  admin@school.edu / Admin123!');
    console.log('Parent: parent@family.com / Parent123!');
    console.log('Driver: driver@school.edu / Driver123!');
    console.log('');
    console.log('⚠️  Change these passwords immediately in production!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating users:', error);
    process.exit(1);
  }
}

createUsers();
