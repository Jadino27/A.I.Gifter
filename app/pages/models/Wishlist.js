const mongoose = require("mongoose");

const WishlistSchema = new mongoose.Schema({
  
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wishlist',
    required: true,
  },

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RegisteredUser',
    required: true,
  },

  title: {
    type: String,
    required: true,
  },

  products: [{
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    }
  }], 

}, { timestamps: true });

module.exports = mongoose.model("Wishlist", WishlistSchema, 'Wishlist');

