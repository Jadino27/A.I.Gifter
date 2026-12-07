db.Wishlist.aggregate([
  { $unwind: "$products" }, // Destruttura l'array dei prodotti
  { $group: { 
      _id: "$owner_id", 
      totalProducts: { $sum: 1 } // Conta il numero di prodotti per wishlist
    } 
  },
  { $group: { 
      _id: null, 
      averageProductsPerUser: { $avg: "$totalProducts" } // Calcola la media di prodotti per utente
    } 
  },
  { $project: { 
      _id: 0, 
      averageProductsPerUser: 1 
    } 
  }
]);
