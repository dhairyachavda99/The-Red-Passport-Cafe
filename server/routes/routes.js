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
    ...req.body,
    image: req.file ? `/Images/${req.file.filename}` : req.body.image
  };
  const item = new MenuItem(itemData);
  await item.save();
  res.json(item);
});

// Order routes
router.get('/orders', async (req, res) => {
  const orders = await Order.find().populate('items.menuItem').sort({ createdAt: -1 });
  res.json(orders);
});

router.post('/orders', async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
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
    ...req.body,
    image: req.file ? `/Images/${req.file.filename}` : req.body.image
  };
  const item = await MenuItem.findByIdAndUpdate(req.params.id, updateData, { new: true });
  res.json(item);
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
