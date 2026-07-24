const mongoose = require('mongoose');

let isConnected = false;
let useMemoryStore = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aura_luxe_db', {
      serverSelectionTimeoutMS: 2500, // Quick timeout to fallback cleanly if local MongoDB server is not running
    });
    isConnected = true;
    console.log(`[MongoDB Connected]: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[MongoDB Warning]: Local/Remote MongoDB not active (${error.message}).`);
    console.log(`[Database System]: Initializing High-Performance In-Memory Store & Dynamic Mock Provider...`);
    useMemoryStore = true;
    isConnected = true;
  }
};

module.exports = {
  connectDB,
  getIsConnected: () => isConnected,
  getUseMemoryStore: () => useMemoryStore
};
