require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const seedData = require('./utils/seeder');

async function forceReseed() {
  console.log('=== FORCE RESEEDING SMARTNEST DATABASE ===');
  try {
    await connectDB();
    
    // Drop collections
    const collections = ['products', 'categories', 'brands'];
    for (const colName of collections) {
      try {
        await mongoose.connection.collection(colName).drop();
        console.log(`🗑️ Dropped collection: ${colName}`);
      } catch (err) {
        console.log(`⚠️ Collection ${colName} did not exist or could not be dropped.`);
      }
    }

    console.log('🌱 Starting seeder...');
    await seedData();
    console.log('✅ Reseeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Force reseed error:', error.message);
    process.exit(1);
  }
}

forceReseed();
