const { getDbConnection } = require('./connectionManager');

async function deleteDocument(collectionName, query) {
  try {
    const db = getDbConnection();
    const collection = db.collection(collectionName);

    const result = await collection.deleteOne(query);
    
    return result;
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
}

module.exports = deleteDocument;
