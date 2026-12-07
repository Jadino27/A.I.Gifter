const mongoose = require("mongoose");

const RegisteredUserSchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RegisteredUser',
  },

  wishlistId: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wishlist',
  }],

  giftReservationId: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GiftReservation',
  }],

  password: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    required: true,
    enum: ['customer', 'admin', 'advertiser'], // Definisce i valori accettabili per role
  },

}, { timestamps: true });

module.exports = mongoose.model('RegisteredUser', RegisteredUserSchema , 'RegisteredUser');