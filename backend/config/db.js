const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: 'CampusLostFoundDB',
  });

  console.log(`MongoDB Connected: ${conn.connection.host} (DB: ${conn.connection.name})`);
};

module.exports = connectDB;
