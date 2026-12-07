const mongoose = require("mongoose");

const AdCampaignSchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AdCampaign',
    required: true,
  },

  advertiserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RegisteredUser',
    required: true,
  },

  campaignName: { // Nome della campagna pubblicitaria
    type: String,
    required: true,
  },

  startDate: {
    type: Date,
    required: true,
  },

  endDate: {
    type: Date,
    required: true,
  },

  budget: {
    type: Number,
    required: true,
  },

  targetAudience: {
    type: String,
    required: true,
  },

  ads: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AdvertisedProduct',
  }],

  clicks: {
    type: Number,
    required: true,
  },
  
}, { timestamps: true });

module.exports = mongoose.model('AdCampaign', AdCampaignSchema, 'AdCampaign');
