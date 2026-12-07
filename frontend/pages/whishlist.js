// pages/wishlist.js
import React from 'react';

const fakeWishlists = [
  {
    _id: "1",
    ownerId: "user123",
    products: [
      { _id: "p1", url: "https://example.com/product1", title: "Product 1" },
      { _id: "p2", url: "https://example.com/product2", title: "Product 2" }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: "1",
    ownerId: "user123",
    products: [
      { _id: "p1", url: "https://example.com/product1", title: "Product 1" },
      { _id: "p2", url: "https://example.com/product2", title: "Product 2" }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: "1",
    ownerId: "user123",
    products: [
      { _id: "p1", url: "https://example.com/product1", title: "Product 1" },
      { _id: "p2", url: "https://example.com/product2", title: "Product 2" }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const WishlistPage = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-bold my-4">Welcome back</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {fakeWishlists.map((wishlist, index) => (
          <div key={wishlist._id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out">
            <h3 className="text-lg font-semibold mb-2">{`Wishlist ${index + 1}`}</h3>
            <ul className="list-disc pl-5 space-y-2">
              {wishlist.products.map((product) => (
                <li key={product._id} className="my-1">
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                    {product.title}
                  </a>
                </li>
              ))}
            </ul>
            <button className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full">
              Riserva la Wishlist
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;