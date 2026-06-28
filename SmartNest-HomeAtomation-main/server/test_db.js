require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

const run = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/smartnest';
    console.log('Connecting to:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected.');
    
    const admins = await Admin.find({});
    console.log('Admins found:', admins);
    
    mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
  }
};

run();
