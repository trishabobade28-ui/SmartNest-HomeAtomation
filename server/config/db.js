const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/smartnest';
  try {
    console.log(`Attempting to connect to MongoDB at: ${uri}`);
    // Short timeout so we don't hang if local mongodb is not running
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`Could not connect to external MongoDB: ${error.message}`);
    console.info(`Starting in-memory MongoDB Server instead...`);
    try {
      const mongod = await MongoMemoryServer.create();
      const memoryUri = mongod.getUri();
      console.log(`In-memory MongoDB Server started at: ${memoryUri}`);
      const conn = await mongoose.connect(memoryUri);
      console.log(`Connected to in-memory MongoDB: ${conn.connection.host}`);
    } catch (memError) {
      console.error(`Failed to start in-memory MongoDB: ${memError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
