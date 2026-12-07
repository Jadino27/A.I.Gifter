db.Wishlist.aggregate([
  {
    $unwind: "$products"
  },
  {
    $lookup: {
      from: "Products", // Nome della collezione dei prodotti
      localField: "products.listing_id", // Campo nel documento Wishlist che corrisponde all'ID del prodotto
      foreignField: "listing_id", // Assicurati che listing_id sia il campo giusto in Products
      as: "productDetails"
    }
  },
  {
    $unwind: "$productDetails"
  },
  {
    $group: {
      _id: null,
      averagePrice: { $avg: "$productDetails.price.amount" } // Calcolo del prezzo medio
    }
  },
  {
    $project: {
      _id: 0,
      averagePrice: 1
    }
  }
]);

