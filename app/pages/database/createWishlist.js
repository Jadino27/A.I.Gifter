import { getDbConnection } from '../database/connectionManager';
import { redisConnect } from '../database/redisManager';
import { generateID } from '../database/generateDocs';

async function createWishlist(role, userId) {
    // Generate a unique ID for the new wishlist
    const wishlistId = generateID();
                
    // Connect to Redis
    const redis = await redisConnect();

    // Define a common wishlist object structure
    const newWishlist = {
        _id: wishlistId,
        title: 'My Wishlist '+String(Date.now()),
        ownerId: userId,
        products: [], // Initially empty
    };

    // Always create the wishlist in Redis
    await redis.set(`wishlist:${wishlistId}`, JSON.stringify(newWishlist), 'EX', 3600); // Expires in 1 hour for guests

    // If the user is not a guest, also store the wishlist in MongoDB
    if (role !== 'guest') {
        await getDbConnection(); // Ensure MongoDB connection

        // Create a new wishlist document and save it in MongoDB
        const wishlistDocument = new Wishlist({
            _id: wishlistId, // Assuming your schema uses _id for the wishlist ID
            title: 'My Wishlist '+String(Date.now()),
            ownerId: userId,
            products: [], // Initially empty
        });
        await wishlistDocument.save();
    }

    return wishlistId;
}

module.exports = { createWishlist };