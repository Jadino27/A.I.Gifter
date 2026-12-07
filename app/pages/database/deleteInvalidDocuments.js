const mongoose = require('mongoose');
const YourModel = require('../models/Products'); // replace with the path to your model

async function deleteInvalidDocuments(fieldName) {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const query = {
      $or: [{ [fieldName]: { $exists: false } }, { [fieldName]: null }]
    };

    const result = await YourModel.deleteMany(query);
    console.log(`Documents deleted: ${result.deletedCount}`);

    return result;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  } finally {
    await mongoose.disconnect();
  }
}

exports.deleteInvalidDocuments = deleteInvalidDocuments;
