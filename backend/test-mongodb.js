const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school-bus-tracking');
    console.log('✓ MongoDB connection successful');
    
    // Test if we can create a simple document
    const Test = mongoose.model('Test', new mongoose.Schema({ name: String }));
    await Test.create({ name: 'test' });
    await Test.deleteOne({ name: 'test' });
    console.log('✓ MongoDB operations working');
    
    await mongoose.connection.close();
    console.log('✓ Connection closed');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
  }
}

testConnection();
