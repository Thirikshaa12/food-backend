const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  productTitle: String,
  productImage: String,
  price: Number,
  quantity: Number,
  customization: String,
  deliveryAddress: String,
  contactNumber: String,
  orderDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
