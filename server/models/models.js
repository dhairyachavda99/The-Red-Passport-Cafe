const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  description: { type: String },
  ingredients: { type: String },
  available: { type: Boolean, default: true }
});

const orderSchema = new mongoose.Schema({
  items: [{ 
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: false },
    customItem: {
      name: { type: String },
      price: { type: Number },
      image: { type: String },
      isCustom: { type: Boolean, default: false }
    },
    quantity: Number,
    price: Number
  }],
  total: { type: Number, required: true },
  tableNumber: { type: String, required: true },
  status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending' },
  cleared: { type: Boolean, default: false },
  discount: { type: Number, default: 0 },
  paymentMethod: { type: String, default: 'cash' },
  subtotal: { type: Number },
  cgst: { type: Number },
  sgst: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

module.exports = {
  MenuItem: mongoose.model('MenuItem', menuItemSchema),
  Order: mongoose.model('Order', orderSchema)
};
