db.GiftReservation.aggregate([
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
]);
