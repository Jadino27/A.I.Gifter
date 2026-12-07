const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  price: { //prezzo neldb è un oggetto json "{'amount': 1200, 'divisor': 100, 'currency_code': 'USD'}"
    type: Number,
    required: true,
  },

  tags: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductCategory',
    required: true,
  }],

  url: {
    type: String,
    required: true,
  },
  
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);