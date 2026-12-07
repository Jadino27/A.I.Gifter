const { getDbConnection } = require('./connectionManager');

async function fetchProducts() {
  try {
    const db = getDbConnection();
    const collection = db.collection('Products'); // Sostituisci con il nome effettivo della tua collezione

    // Recupera i primi 20 documenti dalla collezione
    const products = await collection.find({}).limit(20).toArray();

    return products;
  } catch (error) {
    console.error('Errore nel recupero dei primi 20 prodotti:', error);
    throw error;
  }
}

module.exports = fetchFirst20Products;
