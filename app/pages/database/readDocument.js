const { getDbConnection } = require('./connectionManager');

async function readDocument(collectionName, query) {
  try {
    const db = getDbConnection();
    const collection = db.collection(collectionName);

    const document = await collection.findOne(query);
    
    return document;
  } catch (error) {
    console.error('Error reading document:', error);
    throw error;
  }
}

module.exports = readDocument;
