db.AdCampaign.aggregate([
  {
    $lookup: {
      from: "AdvertisedProducts", //nome della collezione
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
      campaignName: { $first: "$name" },
      totalClicks: { $sum: "$advertisedProducts.clicks" }
    }
  },
  {
    $sort: { totalClicks: -1 }
  },
  {
    $limit: 10
  }
]);
