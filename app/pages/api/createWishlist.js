const createWishlist = require('../database/createWishlist');

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const { role, userId } = req.body;

        try {
            const wishlistId = await createWishlist(role, userId);
            
            return res.status(201).json({ message: 'Wishlist created successfully', wishlistId: wishlistId });

        } catch (error) {
            console.error("Error creating wishlist:", error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    } else {
        return res.status(405).json({ error: 'Method not allowed' });
    }
}
