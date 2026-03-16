import React from 'react';

function Orders({ orders, updateStatus, generateBill }) {
  return (
    <div className="orders">
      <h2>Orders</h2>
      {orders.map(order => (
        <div key={order._id} className={`order-card ${order.status}`}>
          <div className="order-header">
            <span>Table #{order.tableNumber} - Order #{order._id.slice(-6)}</span>
            <span className={`status ${order.status}`}>{order.status}</span>
          </div>
          <div className="order-items">
            {order.items.map((item, i) => (
              <div key={i}>
                {item.menuItem?.name} x{item.quantity} - ₹{item.price * item.quantity}
              </div>
            ))}
          </div>
          <div className="order-footer">
            <strong>Total: ₹{order.total}</strong>
            <button onClick={() => generateBill(order)} className="view-bill-btn">View Bill</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
