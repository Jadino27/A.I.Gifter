
const { getDbConnection } = require('./connectionManager');

async function executeQuery(collectionName, query) {
  try {
    const db = getDbConnection(); // Get the existing database connection
    const collection = db.collection(collectionName); // Access the collection

    // Execute the query
    const result = await collection.find(query).toArray();
    
    return result;
  } catch (error) {
    console.error('Error executing query:', error);
    throw error; // Rethrow the error so the caller can handle it
  }
}

module.exports = executeQuery;
