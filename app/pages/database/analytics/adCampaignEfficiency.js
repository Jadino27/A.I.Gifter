db.AdCampaign.aggregate([
  {
    $project: {
      name: 1,
      budget: 1,
      efficiency: {
        $cond: {
          if: { $eq: ["$budget", 0] }, // Evita la divisione per zero
          then: "N/A", // Puoi anche scegliere di mettere un valore specifico come 0 o null
          else: { $divide: ["$totalClicks", "$budget"] }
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
]);
