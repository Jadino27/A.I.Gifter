
async function checkCollections(connection, collections) 
{    
    // Ensure all collections exist

    collections.forEach(collection => {
    createCollectionIfNotExists(connection, collection)
        //.then(() => console.log(`Ensured collection ${collection} exists`))
        .catch(err => console.error(`Error ensuring collection ${collection} exists:`, err));
    });
}

async function createCollectionIfNotExists(connection, collectionName) {

    const collectionsDB = await connection.listCollections().toArray();

    const collectionNames = collectionsDB.map(c => c.name);
    //console.log(collectionNames);

    if (!collectionNames.includes(collectionName)) {
        await connection.createCollection(collectionName);
        console.log(`Collection ${collectionName} created`);
    } else {
        //console.log(`Collection ${collectionName} already exists`);
    }
}


module.exports = { checkCollections };
