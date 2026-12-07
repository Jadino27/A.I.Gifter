
const analytics = require('../database/runAnalytics');

export default async function handler(req, res) {
    const { analyticName } = req.query; // Or req.body, depending on how you send data

    try {
        let result;

        switch (analyticName) 
        {
            case 'adCampaignPerformance':
                result = await analytics.runAdCampaignPerformance();
            break;
            
            case 'averagePriceInWishlists':
                result = await analytics.runAveragePriceInWishlists();
            break;

            case 'adCampaignEfficiency':
                result = await analytics.runAdCampaignEfficiency();
            break;

            case 'averageProductsPerUser':
                result = await analytics.runAverageProductsPerUser();
            break;

            case 'frequentTagsInWishlists':
                result = await analytics.runFrequentTagsInWishlists();
            break;

            case 'mostCommonTagsInGiftReservations':
                result = await analytics.runMostCommonTagsInGiftReservations();
            break;

            case 'mostReservedProducts':
                result = await analytics.runMostReservedProducts();
            break;

            case 'runPopularProducts':
                result = await analytics.runPopularProducts();
            break;

            default:
                return res.status(400).json({ error: 'Invalid analytic name' });
        }

        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
