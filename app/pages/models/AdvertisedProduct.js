const mongoose = require("mongoose");

const AdvertisedProductSchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Products',
    required: true,
  },

  adCampaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AdCampaign',
  },

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  price: {
    amount: {
      type: Number, // Rappresenta l'importo in centesimi
      required: true
    },
    
    currency_code: {
      type: String, // Codice ISO della valuta (es. "USD", "EUR")
      required: true
    }},

  tags: [{
    type: String, // Array di stringhe
    required: true
  }],

  listing_id: { // Id del prodotto nel sito di origine, serve per ricavarsi l'url
    type: Number,
    required: true,
  },

  url: {
    type: String,
    required: true,
  },

  clicks: {
    type: Number,
  },
  
}, { timestamps: true });

module.exports =  mongoose.model('AdvertisedProduct', AdvertisedProductSchema, 'AdvertisedProduct');
