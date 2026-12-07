const searchDocument = require('../database/searchDocument'); // Assuming this correctly sets up and exports a MongoDB connection

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const { userId } = req.body;

        try {
            // Assuming wishlists are stored in a collection named "wishlists"
            // and that "ownerId" is the field we're matching against
            const collectionName = 'Wishlist';
            const field = 'ownerId'; // Adjust based on your schema

            const array = [userId]; // Wrapping userId in an array to match the searchDocument signature

            const wishlists = await searchDocument(collectionName, field, array, true, false, true); //do not cache this search

            console.log("wishlists:", wishlists);

            return res.status(200).json(wishlists);
            
        } catch (error) {
            console.error("Error fetching user's wishlists:", error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    } else {
        return res.status(405).json({ error: 'Method not allowed' });
    }
}
