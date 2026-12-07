const e = require('express');
const { getDbConnection } = require('./connectionManager');
const { redisConnect } = require('./redisManager');
const { ObjectId } = require('mongodb'); // Import ObjectId


async function searchDocument(collectionName, field, array, generic = true, cached = true, isId = false) {
  try {
    const db = await getDbConnection();
    const redis = await redisConnect();

    // Construct a unique cache key based on the collection, field, and query array
    const cacheKey = `search:${collectionName}:${field}:${array.join(',')}`;

    if (cached) 
    {
      // Try fetching the results from Redis first
      const cachedResults = await redis.get(cacheKey);
      if (cachedResults) {
        // If found in cache, parse and return the results
        console.log('Returning cached results for', cacheKey);
        return JSON.parse(cachedResults);
      }
    }
    
    // console.log(collectionName);
    const collection = db.collection(collectionName);

    // Constructing the query object
    let queryObject = {};
    let pipeline = [];
    if(isId)
    {  
      // Update the query object to match the document with the specified ObjectId
      
      const myId = array[0].toString().trim();
      console.log("myId:" + myId.trim() + ' ' + typeof(myId));
      //queryObject[field] = new ObjectId(myId); //why the fuck does this not work?
      queryObject[field] = new ObjectId('8cf76eb2d3a059148cf76eb2');
      // Simplify the pipeline to just match the query object
      pipeline = [{ $match: queryObject }];
    }
    else
    {
      queryObject[field] = { $in: array };
      pipeline = [
        { $match: queryObject },
        { $addFields: { 
            numMatches: {
              $size: {
                $setIntersection: [`$${field}`, array]
              }
            }
          }
        },
        { $sort: { numMatches: -1 } }, // Sort by numMatches in descending order
        { $limit: 10 }, // Limit to 10 results
      ];
    }

    // Aggregation pipeline to sort by the number of matched tags
    


    // Executing the aggregation pipeline
    const documents = await collection.aggregate(pipeline).toArray();
    let results;
    if(generic)
    {
      results = documents.map(doc => doc);
    }
    else
    {
      results = documents.map(doc => ({
        id: doc._id,
        listingId: doc.listing_id,
        title: doc.title,
        description: doc.description,
        url: doc.url,
        price: `${(doc.price.amount / doc.price.divisor).toFixed(2)} ${doc.price.currency_code}`,
        // Placeholder for image URL
        imageUrl: doc.imageUrl || 'https://picsum.photos/200' // Replace with actual image URL
      }));
    }

    // Optionally, print each document to the console
    // results.forEach(doc => console.log("Hit: Found \""+doc.title+"\n+ "+doc.url+"\n+ "+doc.price+"\n+ "+doc.imageUrl+"\n"));
    if(cached)
    {
      await redis.set(cacheKey, JSON.stringify(results), 'EX', 3600);
      console.log('Cached results for', cacheKey);
    }
    return results;

  } catch (error) {
    console.error('Error searching documents:', error);
    throw error;
  }
}

module.exports = searchDocument;
