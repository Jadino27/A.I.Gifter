const mongoose = require('mongoose');
const YourModel = require('../models/Products'); // replace with the path to your model

async function listInvalidDocuments(fieldName) {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const query = {
      $or: [{ [fieldName]: { $exists: false } }, { [fieldName]: null }]
    };

    const documents = await YourModel.find(query);
    console.log('Documents with missing or null field:', documents);

    return documents;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  } finally {
    await mongoose.disconnect();
  }
}

exports.listInvalidDocuments = listInvalidDocuments;