db.GiftReservation.aggregate([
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
        productName: "$productDetails.title", // Include the product name in the final output
        productPrice: "$productDetails.price.amount" // Optionally include the product price
      }
    },
    {
      $limit: 10 // Optionally limit the results to the top 10 most reserved products
    }
  ]);
  
   