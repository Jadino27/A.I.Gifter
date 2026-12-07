import axios from 'axios';

export default async function handler(req, res) {
    if (!req.query.listing_id) {
        return res.status(400).json({ error: 'Listing ID is required' });
    }

    const listing_id = req.query.listing_id;
    const API_KEY = process.env.ETSY_API_KEY;
    const url = `https://openapi.etsy.com/v3/application/listings/${listing_id}/images`;

    try {
        const response = await axios.get(url, {
            headers: { 'x-api-key': API_KEY }
        });
        const images = response.data.results;

        if (images.length > 0) {
            // Return the first image's URL
            res.status(200).json({ imageUrl: images[0].url_fullxfull });
        } else {
            res.status(404).json({ error: 'No images found for this listing' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
