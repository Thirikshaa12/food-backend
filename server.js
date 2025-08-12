const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const orderRoutes=require('./routes/orderRoutes')
const adminRoutes=require('./routes/adminRoutes')
const productRoutes = require('./routes/productRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const MONGO_URI = "mongodb://localhost:27017/foodDB"; // or your own DB name
mongoose.connect(MONGO_URI);
console.log("MongoDB Connected");

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/uploads', express.static('public/uploads'));

// Routes
// app.use('/api/products', productRoutes);

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
