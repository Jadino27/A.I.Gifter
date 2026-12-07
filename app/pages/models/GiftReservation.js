const mongoose = require("mongoose");


const GiftReservationSchema = new mongoose.Schema({

  _id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GiftReservation',
    required: true,
  },

  customerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'RegisteredUser',
    required: true, 
  },
  
  productId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Products',
    required: true, 
  },
  
  wishlistId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wishlist', 
    required: true, 
  },

  reserverId: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'RegisteredUser', 
    required: true, 
  },

}, { timestamps: true }); 
 
module.exports  = mongoose.model('GiftReservation', GiftReservationSchema, 'GiftReservation');
