// dbConnection.js
const { MongoClient } = require('mongodb');
const mongoose = require('mongoose');

let dbConnection = null;

async function connectToDatabase(uri) {

  if (dbConnection) {
    console.warn('Already connected to database.');
    return dbConnection;
  }

  const client = new MongoClient(uri);

  try {
    await client.connect(); //funziona

    dbConnection = client.db("AIGifter");
    mongoose.connect(uri);
    console.log('Successfully connected to AIGifter Database.');
  } catch (error) {
    console.error('Failed to connect to AIGifter Database:', error);
    throw error; // Rethrow the error so the caller can handle it
  }

  return dbConnection;
}

async function getDbConnection() {
  if (dbConnection == null) 
  {
    console.warn('No database connection. Calling connectToDatabase with default url first.');
    dbConnection = await connectToDatabase(process.env.MONGODB_URI);
    return dbConnection;
  }

  console.log('Already connected to database');
  return dbConnection;
}

async function disconnectFromDatabase() {
  if (!dbConnection) {
    console.log('No database connection to close.');
    return;
  }

  try {
    await dbConnection.client.close();
    console.log('Disconnected from MongoDB.');
  } catch (error) {
    console.error('Failed to disconnect from MongoDB:', error);
    throw error;
  }
}

module.exports = {
  connectToDatabase,
  getDbConnection,
  disconnectFromDatabase,
};
