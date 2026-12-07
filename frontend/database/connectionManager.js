// dbConnection.js
const { MongoClient } = require('mongodb');
const mongoose = require('mongoose');

let dbConnection;

async function connectToDatabase(uri) {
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

function getDbConnection() {
  if (!dbConnection) {
    throw new Error('No database connection. Call connectToDatabase first.');
  }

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