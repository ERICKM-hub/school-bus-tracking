const mongoose = require('mongoose');
require('dotenv').config();

const initDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school-bus-tracking');
    console.log('✓ Connected to MongoDB');

    // Import models
    const User = require('./models/User');
    const Student = require('./models/Student');
    const Bus = require('./models/Bus');
    const Route = require('./models/Route');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Student.deleteMany({});
    await Bus.deleteMany({});
    await Route.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create sample admin user
    console.log('Creating sample data...');
    const adminUser = new User({
      name: 'System Administrator',
      email: 'admin@school.com',
      password: 'password',
      role: 'admin',
      phone: '+1234567890'
    });
    await adminUser.save();

    // Create sample parent user
    const parentUser = new User({
      name: 'John Parent',
      email: 'parent@school.com',
      password: 'password',
      role: 'parent',
      phone: '+1234567891'
    });
    await parentUser.save();

    // Create sample driver user
    const driverUser = new User({
      name: 'Mike Driver',
      email: 'driver@school.com',
      password: 'password',
      role: 'driver',
      phone: '+1234567892'
    });
    await driverUser.save();

    // Create sample bus
    const bus = new Bus({
      busNumber: 'BUS-001',
      licensePlate: 'SCH-001',
      capacity: 40,
      driver: driverUser._id,
      status: 'active'
    });
    await bus.save();

    // Update driver with assigned bus
    driverUser.assignedBus = bus._id;
    await driverUser.save();

    // Create sample students
    const student1 = new Student({
      studentId: 'STU001',
      name: 'Alice Johnson',
      grade: '5th Grade',
      parent: parentUser._id,
      assignedBus: bus._id,
      homeAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001'
      },
      school: {
        name: 'Elementary School',
        address: '456 School St, New York, NY'
      }
    });

    const student2 = new Student({
      studentId: 'STU002',
      name: 'Bob Smith',
      grade: '6th Grade',
      parent: parentUser._id,
      assignedBus: bus._id,
      homeAddress: {
        street: '789 Oak Ave',
        city: 'New York',
        state: 'NY',
        zipCode: '10002'
      },
      school: {
        name: 'Elementary School',
        address: '456 School St, New York, NY'
      }
    });

    await student1.save();
    await student2.save();

    // Update parent with children
    parentUser.children = [student1._id, student2._id];
    await parentUser.save();

    // Create sample route
    const route = new Route({
      routeNumber: 'RT-001',
      name: 'Morning Elementary Route',
      bus: bus._id,
      stops: [
        {
          sequence: 1,
          location: {
            name: 'Main Street Stop',
            address: '123 Main St, New York, NY',
            coordinates: { lat: 40.7128, lng: -74.0060 }
          },
          estimatedArrival: '07:30 AM'
        },
        {
          sequence: 2,
          location: {
            name: 'Oak Avenue Stop',
            address: '789 Oak Ave, New York, NY',
            coordinates: { lat: 40.7210, lng: -74.0100 }
          },
          estimatedArrival: '07:45 AM'
        }
      ],
      schedule: {
        morning: { startTime: '07:00', endTime: '09:00' },
        afternoon: { startTime: '14:00', endTime: '16:00' }
      }
    });
    await route.save();

    // Update bus with route
    bus.route = route._id;
    await bus.save();

    console.log('✓ Sample data created successfully');
    console.log('\n=== Demo Accounts ===');
    console.log('Admin: admin@school.com / password');
    console.log('Parent: parent@school.com / password');
    console.log('Driver: driver@school.com / password');
    console.log('\n=== Sample Students ===');
    console.log('Alice Johnson (STU001) - 5th Grade');
    console.log('Bob Smith (STU002) - 6th Grade');
    console.log('\n=== Sample Bus ===');
    console.log('BUS-001 assigned to Mike Driver');

    process.exit(0);
  } catch (error) {
    console.error('✗ Error initializing database:', error);
    process.exit(1);
  }
};

initDatabase();
