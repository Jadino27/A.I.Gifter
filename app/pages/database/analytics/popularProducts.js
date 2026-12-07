db.Wishlist.aggregate([
    {
      $unwind: "$products" // Assumendo che "products" sia un array di product IDs nella Wishlist
    },
    {
      $group: {
        _id: "$products.listing_id", // Gruppa per il listing_id che rappresenta il product ID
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
        foreignField: "_id", // Qui usiamo "_id" perché stiamo confrontando ObjectId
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
  ]);
  