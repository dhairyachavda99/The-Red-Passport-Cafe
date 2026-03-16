import React from 'react';

function Cart({ cart, setCart, placeOrder, tableNumber, setTableNumber }) {
  const [paymentMethod, setPaymentMethod] = React.useState('cash');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => 
      item._id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <input 
            type="number" 
            placeholder="Enter Table Number" 
            value={tableNumber} 
            onChange={(e) => setTableNumber(e.target.value)}
            className="table-input"
          />
          {cart.map(item => (
            <div key={item._id} className="cart-item">
              <span>{item.name}</span>
              <div className="quantity-controls">
                <button onClick={() => updateQuantity(item._id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, 1)}>+</button>
              </div>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="cart-total">
            <div className="payment-method-section">
              <label htmlFor="payment-method"><strong>Payment Method:</strong></label>
              <select 
                id="payment-method"
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="pos-payment-select"
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="upi">UPI</option>
                <option value="wallet">Digital Wallet</option>
              </select>
            </div>
            <strong>Total: ₹{total.toFixed(2)}</strong>
            <button onClick={() => placeOrder(paymentMethod)} className="place-order">Place Order</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
