const { getDbConnection } = require('../database/connectionManager');

async function runAdCampaignPerformance() 
{
    const db = await getDbConnection();

    const pipeline = [
        {
          $lookup: {
            from: "AdvertisedProduct", 
            localField: "_id",
            foreignField: "adCampaignId",
            as: "advertisedProducts"
          }
        },
        {
          $unwind: "$advertisedProducts"
        },
        {
          $group: {
            _id: "$_id",
            campaignName: { $first: "$campaignName" },
            totalClicks: { $sum: "$advertisedProducts.clicks" }
          }
        },
        {
          $sort: { totalClicks: -1 }
        },
        {
          $limit: 10
        }
      ];

      const result = await db.collection('AdCampaign').aggregate(pipeline).toArray();

      console.log(result);

      return result.map(item => ({
        campaignId: item._id, 
        campaignName: item.campaignName,
        totalClicks: item.totalClicks
      }));
}

async function runAveragePriceInWishlists() 
{
    const db = await getDbConnection();

    const pipeline =[
      {
        $lookup: {
          from: "Products",
          let: { productListingIds: "$products.listing_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $in: ["$listing_id", "$$productListingIds"]
                }
              }
            },
            {
              $group: {
                _id: null,
                averagePrice: { $avg: "$price.amount" }
              }
            }
          ],
          as: "averagePriceDetails"
        }
      },
      {
        $unwind: "$averagePriceDetails"
      },
      {
        $project: {
          _id: 0,
          averagePrice: "$averagePriceDetails.averagePrice"
        }
      }
    ];

      const result = await db.collection('Wishlist').aggregate(pipeline).toArray();

      return result.map(item => ({
        averagePrice: item.averagePrice
      }));
}

async function runAdCampaignEfficiency()
{
    const db = await getDbConnection();

    const pipeline = [
        {
          $project: {
            campaignName: 1,
            budget: 1,
            efficiency: {
              $cond: {
                if: { $eq: ["$budget", 0] }, // Evita la divisione per zero
                then: "N/A", // Puoi anche scegliere di mettere un valore specifico come 0 o null
                else: { $divide: ["$clicks", "$budget"] }
              }
            }
          }
        },
        {
          $sort: { efficiency: -1 }
        },
        {
          $limit: 10
        }
      ];

      const result = await db.collection('AdCampaign').aggregate(pipeline).toArray();

      return result.map(item => ({
        campaignName: item.campaignName,
        campaignBudget: item.budget,
        efficiency: item.efficiency
      }));

}

async function runAverageProductsPerUser() 
{
    const db = await getDbConnection();

    const pipeline = [
      { $unwind: "$products" }, // Deconstructs the array of products
      { $group: { 
          _id: "$_id", // Group by wishlist ID
          owner_id: { $first: "$owner_id" }, // Get the owner ID of the wishlist
          totalProducts: { $sum: 1 } // Counts the number of products in each wishlist
        } 
      },
      { $group: { 
          _id: "$owner_id", // Group by user (owner)
          averageProductsPerWishlist: { $avg: "$totalProducts" } // Calculates the average number of products per wishlist for each user
        } 
      },
      { $group: {
          _id: null,
          averageProductsPerUser: { $avg: "$averageProductsPerWishlist" } // Calculates the overall average across all users
        }
      },
      { $project: { 
          _id: 0, 
          averageProductsPerUser: 1 
        } 
      }
    ];

      const result = await db.collection('Wishlist').aggregate(pipeline).toArray();

      return result.map(item => ({
        averageProductsPerUser: item.averageProductsPerUser
      }));
}

async function runFrequentTagsInWishlists()
{
    const db = await getDbConnection();

    const pipeline = [
      {
          $lookup: {
              from: "Products",
              localField: "products._id",
              foreignField: "_id",
              as: "productDetails"
          }
      },
      {
          $project: {
              productTags: "$productDetails.tags"
          }
      },
      {
          $unwind: "$productTags" // Unwind the array of tags
      },
      {
          $group: {
              _id: "$productTags", // Group by tags
              count: { $sum: 1 } // Count occurrences
          }
      },
      {
          $sort: { count: -1 } // Sort by count in descending order
      },
      {
          $limit: 10 // Limit to top 10 results
      }
  ];

   
      const result = await db.collection('Wishlist').aggregate(pipeline).toArray();

      return result.map(item => ({
        tag: item._id,
        count: item.count
      }));
}

async function runMostCommonTagsInGiftReservations()
{
    const db = await getDbConnection();

    const pipeline = [
        {
          $lookup: {
            from: "Products",
            localField: "productId",
            foreignField: "_id",
            as: "productDetails"
          }
        },
        {
          $unwind: "$productDetails"
        },
        {
          $unwind: "$productDetails.tags"
        },
        {
          $group: {
            _id: "$productDetails.tags",
            count: { $sum: 1 }
          }
        },
        {
          $sort: { count: -1 }
        },
        {
          $limit: 10
        }
      ];

    
      const result = await db.collection('GiftReservation').aggregate(pipeline).toArray();

      return result.map(item => ({
        tag: item._id,
        count: item.count
      }));
}

async function runMostReservedProducts()
{
    const db = await getDbConnection();

    const pipeline = [
        {
          $group: {
            _id: "$productId", // Group by the productId to count reservations per product
            totalReservations: { $sum: 1 } // Sum the total number of reservations for each product
          }
        },
        {
          $sort: { totalReservations: -1 } // Sort the results by the total reservations in descending order
        },
        {
          $lookup: {
            from: "Products", // Join with the Products collection to get product details
            localField: "_id",
            foreignField: "_id",
            as: "productDetails"
          }
        },
        {
          $unwind: "$productDetails" // Unwind the productDetails to flatten the result
        },
        {
          $project: {
            _id: 1,
            totalReservations: 1,
            productName: "$productDetails.title" 
          }
        },
        {
          $limit: 10 // Optionally limit the results to the top 10 most reserved products
        }
      ];

    
      const result = await db.collection('GiftReservation').aggregate(pipeline).toArray();

      return result.map(item => ({
        productId: item._id,
        productName: item.productName,
        totalReservations: item.totalReservations
      }));
}

async function runPopularProducts()
{
    const db = await getDbConnection();

    const pipeline = [
      {
        $unwind: "$products" // Si assume che "products" sia un array di prodotti nella Wishlist
      },
      {
        $group: {
          _id: "$products._id", // Gruppa per l'_id del prodotto
          count: { $sum: 1 } // Conta quante volte ogni prodotto appare nelle wishlist
        }
      },
      {
        $sort: { count: -1 } // Ordina i risultati dal più frequente al meno frequente
      },
      {
        $lookup: {
          from: "Products", // Unisciti alla collezione Products per ottenere i dettagli del prodotto
          localField: "_id",
          foreignField: "_id", // Utilizza "_id" poiché ora stiamo confrontando gli ObjectId direttamente
          as: "productDetails"
        }
      },
      {
        $unwind: "$productDetails"
      },
      {
        $project: {
          _id: 0, // Esclude il campo _id dal risultato
          productId: "$_id", // Include l'ID del prodotto
          productName: "$productDetails.title", // Include il nome del prodotto
          count: 1 // Include il conteggio delle volte che appare nella wishlist
        }
      },
      {
        $limit: 10 // Limita i risultati ai top 10
      }
    ];
    
    const result = await db.collection('Wishlist').aggregate(pipeline).toArray(); 

    return result.map(item => ({
      productId: item.productId,
      productName: item.productName,
      count: item.count
    }));
}


module.exports = 
{ 
    runAdCampaignPerformance,
    runAveragePriceInWishlists,
    runAdCampaignEfficiency,
    runAverageProductsPerUser,
    runFrequentTagsInWishlists,
    runMostCommonTagsInGiftReservations,
    runMostReservedProducts,
    runPopularProducts
};