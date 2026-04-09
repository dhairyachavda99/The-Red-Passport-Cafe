const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { MenuItem, Order } = require('../models/models');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../public/Images'));
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage });

// Menu routes
router.get('/menu', async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

router.post('/menu', upload.single('image'), async (req, res) => {
  const itemData = {
    name: req.body.name,
    category: req.body.category,
    price: parseFloat(req.body.price),
    description: req.body.description || '',
    ingredients: req.body.ingredients || '',
    available: req.body.available === 'true' || req.body.available === true,
    image: req.file ? `/Images/${req.file.filename}` : req.body.image
  };
  
  try {
    const item = new MenuItem(itemData);
    const savedItem = await item.save();
    res.json(savedItem);
  } catch (error) {
    console.error('Error saving item:', error);
    res.status(500).json({ error: error.message });
  }
});

// Order routes
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().populate('items.menuItem').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: error.message });
  }
});

router.post('/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: error.message });
  }
});

router.patch('/orders/:id', async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(order);
});

router.patch('/orders/:id/clear', async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { cleared: true }, { new: true });
  res.json(order);
});

router.put('/menu/:id', upload.single('image'), async (req, res) => {
  const updateData = {
    name: req.body.name,
    category: req.body.category,
    price: parseFloat(req.body.price),
    description: req.body.description || '',
    ingredients: req.body.ingredients || '',
    available: req.body.available === 'true' || req.body.available === true
  };
  
  if (req.file) {
    updateData.image = `/Images/${req.file.filename}`;
  }
  
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(item);
  } catch (error) {
    console.error('Error updating item:', error);
    res.status(500).json({ error: error.message });
  }
});

router.delete('/menu/:id', async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

router.delete('/orders/:id', async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

router.delete('/orders/:id', async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
