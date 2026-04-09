import React, { useState } from 'react';

function POS({ menuItems, orders, fetchOrders }) {
  const [selectedItems, setSelectedItems] = useState([]);
  const [tableNumber, setTableNumber] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [searchTerm, setSearchTerm] = useState('');

  const addItem = (item) => {
    const existing = selectedItems.find(i => i._id === item._id);
    if (existing) {
      setSelectedItems(selectedItems.map(i => 
        i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setSelectedItems([...selectedItems, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setSelectedItems(selectedItems.filter(i => i._id !== id));
    } else {
      setSelectedItems(selectedItems.map(i => i._id === id ? { ...i, quantity } : i));
    }
  };

  const subtotal = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discount) / 100;
  const taxableAmount = subtotal - discountAmount;
  const cgst = taxableAmount * 0.025;
  const sgst = taxableAmount * 0.025;
  const total = taxableAmount + cgst + sgst;

  const handleCheckout = async () => {
    if (!tableNumber) {
      alert('Please enter table number');
      return;
    }
    if (selectedItems.length === 0) {
      alert('Please add items to bill');
      return;
    }

    const order = {
      items: selectedItems.map(i => {
        if (i._id && i._id.toString().startsWith('diy-')) {
          // Handle custom DIY items
          return {
            customItem: {
              name: i.name,
              price: i.price,
              image: i.image,
              isCustom: true
            },
            quantity: i.quantity,
            price: i.price
          };
        } else {
          // Handle regular menu items
          return {
            menuItem: i._id,
            quantity: i.quantity,
            price: i.price
          };
        }
      }),
      total,
      tableNumber,
      discount,
      paymentMethod,
      subtotal,
      cgst,
      sgst
    };

    await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });

    setSelectedItems([]);
    setTableNumber('');
    setDiscount(0);
    fetchOrders();
    alert('Order placed successfully!');
  };

  const filteredItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pos-container">
      <div className="pos-left">
        <input 
          type="text" 
          placeholder="Search items..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pos-search"
        />
        <div className="pos-items-grid">
          {filteredItems.map(item => (
            <div key={item._id} className="pos-item-card" onClick={() => addItem(item)}>
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pos-right">
        <h2>Billing</h2>
        <input 
          type="number" 
          placeholder="Table Number" 
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          className="pos-table-input"
        />

        <div className="pos-bill-items">
          {selectedItems.map(item => (
            <div key={item._id} className="pos-bill-item">
              <span>{item.name}</span>
              <div className="pos-qty-controls">
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                <input 
                  type="number" 
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item._id, parseInt(e.target.value) || 0)}
                />
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
              </div>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="pos-calculations">
          <div className="pos-calc-row">
            <span>Subtotal:</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="pos-calc-row">
            <span>Discount (%):</span>
            <input 
              type="number" 
              value={discount}
              onChange={(e) => setDiscount(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
              className="pos-discount-input"
            />
          </div>
          {discount > 0 && (
            <div className="pos-calc-row">
              <span>Discount Amount:</span>
              <span>-₹{discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="pos-calc-row">
            <span>CGST (2.5%):</span>
            <span>₹{cgst.toFixed(2)}</span>
          </div>
          <div className="pos-calc-row">
            <span>SGST (2.5%):</span>
            <span>₹{sgst.toFixed(2)}</span>
          </div>
          <div className="pos-calc-row pos-total">
            <strong>Total:</strong>
            <strong>₹{total.toFixed(2)}</strong>
          </div>
        </div>

        <select 
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="pos-payment-select"
        >
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="upi">UPI</option>
        </select>

        <button onClick={handleCheckout} className="pos-checkout-btn">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default POS;