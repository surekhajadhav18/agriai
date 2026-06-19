import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Contact from './models/Contact.js';
import Prediction from './models/Prediction.js';
import User from './models/User.js';

dotenv.config();

async function seed() {
  await connectDB();
  await Promise.all([User.deleteMany({}), Prediction.deleteMany({}), Contact.deleteMany({})]);

  const admin = await User.create({
    name: 'AGRI-AI Admin',
    email: process.env.ADMIN_EMAIL || 'admin@agriai.local',
    phone: '9999999999',
    password: 'Admin@12345',
    role: 'admin',
  });
  const user = await User.create({
    name: 'Demo Farmer',
    email: 'farmer@agriai.local',
    phone: '8888888888',
    password: 'Farmer@12345',
    role: 'user',
  });

  await Prediction.create([
    {
      userId: user._id,
      image: 'seed-leaf.jpg',
      imageUrl: '/uploads/seed-leaf.jpg',
      disease: 'Early Blight',
      accuracy: 91,
      confidenceScore: 91,
      symptoms: 'Brown concentric leaf spots and yellowing margins.',
      causes: 'Humid weather and infected crop residue.',
      prevention: 'Rotate crops and avoid overhead watering.',
      treatment: 'Remove infected leaves and apply approved fungicide.',
      fertilizers: 'Balanced NPK, calcium nitrate',
      pesticides: 'Copper fungicide',
      status: 'Unhealthy',
    },
    {
      userId: user._id,
      image: 'seed-healthy.jpg',
      imageUrl: '/uploads/seed-healthy.jpg',
      disease: 'Healthy',
      accuracy: 96,
      confidenceScore: 96,
      symptoms: 'Uniform color and no visible lesions.',
      causes: 'Low disease pressure.',
      prevention: 'Continue weekly scouting.',
      treatment: 'No treatment required.',
      fertilizers: 'Compost and balanced NPK',
      pesticides: 'None',
      status: 'Healthy',
    },
  ]);

  await Contact.create({
    name: 'Field Officer',
    email: 'officer@agriai.local',
    phone: '7777777777',
    message: 'Please review disease reports for the demo farm.',
  });

  console.log('Seed complete');
  console.table([
    { role: 'admin', email: admin.email, password: 'Admin@12345' },
    { role: 'user', email: user.email, password: 'Farmer@12345' },
  ]);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
