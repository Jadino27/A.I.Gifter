const mongoose = require("mongoose");

const InvoiceSchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Invoice',
    required: true,
  },

  advertiserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RegisteredUser',
    required: true,
  },

  totalAmount: {
    type: Number,
    required: true,
  },

  date: {
    type: Date,
    required: true,
  },

}, { timestamps: true });

module.exports = mongoose.model('Invoice', InvoiceSchema, 'Invoice');