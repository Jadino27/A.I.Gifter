const { getDbConnection } = require('./connectionManager');

async function updateDocument(collectionName, query, update) {
  try {
    const db = getDbConnection();
    const collection = db.collection(collectionName);

    const result = await collection.updateOne(query, { $set: update });
    
    return result;
  } catch (error) {
    console.error('Error updating document:', error);
    throw error;
  }
}

module.exports = updateDocument;
