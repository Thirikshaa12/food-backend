const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// 📦 Add a new order
router.post('/add', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (err) {
    console.error("❌ Error placing order:", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

// 🧑‍💻 Get orders by user email
router.get('/user/:email', async (req, res) => {
  try {
    const userOrders = await Order.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(userOrders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user orders" });
  }
});

// Get all orders
// Get all orders (fixed)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();  // ✅ removed populate
    res.json(orders);
  } catch (err) {
    console.error("❌ Error fetching orders:", err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});


// Delete order
router.delete('/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete order' });
  }
});


// 🔍 Get orders for a specific product ID (admin analytics)
router.get('/product/:productId', async (req, res) => {
  try {
    const productOrders = await Order.find({ 'items.productId': req.params.productId });
    res.json(productOrders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders for this product" });
  }
});

// ❌ Delete an order by ID (admin)
router.delete('/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete order" });
  }
});

module.exports = router;
