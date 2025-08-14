const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  quantity: {
    type: String,
    required: true,
  },
  freshnessStatus: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  expiryTime: {
    type: Date,
    required: true,
  },
  listedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  claimedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
});

module.exports = mongoose.model('Food', FoodSchema);
