const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: {type:String},
  category: {type:String},
  image: {
    type: String,
    required: true
  },
  rating: {
    rate: Number,
    count: Number
  }
});

module.exports = mongoose.model("Product", productSchema);