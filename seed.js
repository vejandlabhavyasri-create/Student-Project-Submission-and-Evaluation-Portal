const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedUsers = async () => {
  await connectDB();
  
  try {
    // Clear existing users just to be safe, or just check if they exist
    const facultyExists = await User.findOne({ email: 'faculty@example.com' });
    const studentExists = await User.findOne({ email: 'student@example.com' });

    if (!facultyExists) {
      const faculty = new User({
        name: 'Dr. John Doe',
        email: 'faculty@example.com',
        password: 'password123',
        role: 'faculty'
      });
      await faculty.save();
      console.log('Faculty user created');
    }

    if (!studentExists) {
      const student = new User({
        name: 'Jane Smith',
        email: 'student@example.com',
        password: 'password123',
        role: 'student'
      });
      await student.save();
      console.log('Student user created');
    }

    console.log('Credentials seeded successfully.');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();
