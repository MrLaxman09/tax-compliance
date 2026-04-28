const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Document = require('./models/Document');

const seedDatabase = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gst-compliance',
    );
    console.log('Connected to MongoDB');

    await Promise.all([User.deleteMany({}), Document.deleteMany({})]);
    console.log('Cleared existing users and documents');

    const clientUser = await User.create({
      name: 'Client Demo',
      email: 'client@example.com',
      phone: '+919876543210',
      password: 'password123',
      role: 'client',
    });

    const adminUser = await User.create({
      name: 'Admin Demo',
      email: 'admin@example.com',
      phone: '+919812345678',
      password: 'password123',
      role: 'admin',
    });

    console.log('Seed complete');
    console.log('Client login: client@example.com / password123');
    console.log('Admin login: admin@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
