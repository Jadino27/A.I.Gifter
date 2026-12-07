db.Wishlist.aggregate([
  { $unwind: "$products" },
  { $lookup: {
      from: "Products", // Ensure this is the correct collection name, which should be in lowercase
      localField: "products.listing_id",
      foreignField: "listing_id", // Ensure this field is correct and exists in the Product documents
      as: "productDetails"
    }
  },
  { $unwind: { path: "$productDetails", preserveNullAndEmptyArrays: true } },
  { $unwind: { path: "$productDetails.tags", preserveNullAndEmptyArrays: true } },
  { $group: {
      _id: "$productDetails.tags", 
      count: { $sum: 1 }
    }
  },
  { $sort: { count: -1 } },
  { $limit: 10 }
]);

