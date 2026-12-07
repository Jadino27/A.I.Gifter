
const { getDbConnection } = require('./connectionManager');

async function insertDocument(collectionName, document) {
  try {
    const db = getDbConnection();
    const collection = db.collection(collectionName);

    const result = await collection.insertOne(document);
    console.log(`A document was inserted with the _id: ${result.insertedId}`);
    
    return result.insertedId;
  } catch (error) {
    console.error('An error occurred while inserting the document:', error);
    throw error; // Rethrow the error so the caller can handle it
  }
}

module.exports = insertDocument;
