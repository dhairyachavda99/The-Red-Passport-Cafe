import React, { useState, useEffect } from 'react';
import './App.css';
import Menu from './components/Menu.jsx';
import Orders from './components/Orders.jsx';
import Cart from './components/Cart.jsx';
import Admin from './components/Admin.jsx';
import POS from './components/POS.jsx';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('menu');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [tableNumber, setTableNumber] = useState('');
  const [showBill, setShowBill] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isTableSet, setIsTableSet] = useState(false);
  const [tableOrders, setTableOrders] = useState([]);

  useEffect(() => {
    fetchMenu();
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, [tableNumber]);

  const fetchMenu = async () => {
    const res = await fetch('http://localhost:5000/api/menu');
    const data = await res.json();
    setMenuItems(data);
  };

  const fetchOrders = async () => {
    const res = await fetch('http://localhost:5000/api/orders');
    const data = await res.json();
    setOrders(data);
    if (tableNumber) {
      setTableOrders(data.filter(o => o.tableNumber === tableNumber && !o.cleared));
    }
  };

  const addToCart = (item) => {
    const existing = cart.find(c => c._id === item._id);
    if (existing) {
      setCart(cart.map(c => c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (id, delta) => {
    setCart(cart.map(item => 
      item._id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const placeOrder = async (paymentMethod = 'cash') => {
    if (!tableNumber) {
      showAlert('Please enter table number');
      return;
    }
    const order = {
      items: cart.map(c => {
        if (c._id && c._id.toString().startsWith('diy-')) {
          // Handle custom DIY items
          return {
            customItem: {
              name: c.name,
              price: c.price,
              image: c.image,
              isCustom: true
            },
            quantity: c.quantity,
            price: c.price
          };
        } else {
          // Handle regular menu items
          return {
            menuItem: c._id,
            quantity: c.quantity,
            price: c.price
          };
        }
      }),
      total: cart.reduce((sum, c) => sum + c.price * c.quantity, 0),
      tableNumber,
      paymentMethod
    };
    await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    setCart([]);
    fetchOrders();
    showAlert('Order placed successfully!', 'success');
  };

  const showAlert = (message, type = 'error') => {
    const alertBox = document.createElement('div');
    alertBox.className = `custom-alert ${type}`;
    alertBox.textContent = message;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 2500);
  };

  const generateBill = (order) => {
    // Calculate bill details
    const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cgst = subtotal * 0.025; // 2.5% CGST
    const sgst = subtotal * 0.025; // 2.5% SGST
    const total = subtotal + cgst + sgst;
    
    const billOrder = {
      ...order,
      subtotal,
      cgst,
      sgst,
      total,
      paymentMethod: order.paymentMethod || 'Pending'
    };
    
    setSelectedOrder(billOrder);
    setShowBill(true);
  };

  const generateCollectiveBill = () => {
    const completedOrders = tableOrders.filter(o => o.status === 'completed' && !o.cleared);
    if (completedOrders.length === 0) {
      showAlert('No completed orders for this table');
      return;
    }
    const allItems = [];
    let subtotal = 0;
    completedOrders.forEach(order => {
      order.items.forEach(item => allItems.push(item));
      subtotal += order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    });
    
    const cgst = subtotal * 0.025;
    const sgst = subtotal * 0.025;
    const total = subtotal + cgst + sgst;
    
    setSelectedOrder({ 
      _id: 'collective', 
      tableNumber, 
      items: allItems, 
      subtotal,
      cgst,
      sgst,
      total, 
      createdAt: new Date(),
      status: 'completed',
      paymentMethod: 'Pending'
    });
    setShowBill(true);
  };

  const handleTableSubmit = () => {
    if (!tableNumber) {
      showAlert('Please enter table number');
      return;
    }
    setIsTableSet(true);
    fetchOrders();
  };

  const updateOrderStatus = async (id, status) => {
    await fetch(`http://localhost:5000/api/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    fetchOrders();
  };

  const deleteOrder = async (id) => {
    if (window.confirm('Are you sure you want to clear this order from user view?')) {
      await fetch(`http://localhost:5000/api/orders/${id}/clear`, { 
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' }
      });
      fetchOrders();
      showAlert('Order cleared successfully', 'success');
    }
  };

  return (
    <div className="app">
      {!isTableSet ? (
        <div className="table-entry-screen">
          <div className="table-entry-card">
            <img src="/Images/logo.png" alt="Logo" className="entry-logo" />
            <h1>Welcome to The Red Passport Cafe</h1>
            <p>Please enter your table number to continue</p>
            <input 
              type="number" 
              placeholder="Enter Table Number" 
              value={tableNumber} 
              onChange={(e) => setTableNumber(e.target.value)}
              className="table-entry-input"
              onKeyPress={(e) => e.key === 'Enter' && handleTableSubmit()}
            />
            <button onClick={handleTableSubmit} className="table-entry-btn">Continue</button>
          </div>
        </div>
      ) : (
        <>
          <header className="header">
            <img src="/Images/background.png" alt="Banner" className="header-logo" />
            <h1 className="header-title">The Red Passport Cafe - Table #{tableNumber}</h1>
            <nav className="nav">
              <button onClick={() => setActiveTab('menu')} className={activeTab === 'menu' ? 'active' : ''}>Menu</button>
              <button onClick={() => setActiveTab('myorders')} className={activeTab === 'myorders' ? 'active' : ''}>My Orders</button>
              <button onClick={() => setActiveTab('cart')} className={activeTab === 'cart' ? 'active' : ''}>Cart ({cart.length})</button>
              <button onClick={() => setActiveTab('admin')} className={activeTab === 'admin' ? 'active' : ''}>Admin</button>
            </nav>
          </header>

          <div className="content">
            {activeTab === 'menu' && <Menu items={menuItems} addToCart={addToCart} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} cart={cart} updateCartQuantity={updateCartQuantity} setActiveTab={setActiveTab} />}
            {activeTab === 'myorders' && (
              <div className="orders">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h2>My Orders - Table #{tableNumber}</h2>
                  {tableOrders.filter(o => o.status === 'completed').length > 0 && (
                    <button onClick={generateCollectiveBill} className="collective-bill-btn">Generate Collective Bill</button>
                  )}
                </div>
                {tableOrders.length === 0 ? (
                  <p>No orders yet</p>
                ) : (
                  tableOrders.map(order => (
                    <div key={order._id} className={`order-card ${order.status}`}>
                      <div className="order-header">
                        <span>Order #{order._id.slice(-6)}</span>
                        <span className={`status ${order.status}`}>{order.status}</span>
                      </div>
                      <div className="order-items">
                        {order.items.map((item, i) => {
                          const itemName = item.menuItem?.name || item.customItem?.name || 'Unknown Item';
                          return (
                            <div key={i}>
                              {itemName} x{item.quantity} - ₹{item.price * item.quantity}
                            </div>
                          );
                        })}
                      </div>
                      <div className="order-footer">
                        <strong>Total: ₹{order.total}</strong>
                        <button onClick={() => generateBill(order)} className="view-bill-btn">View Bill</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
            {activeTab === 'cart' && <Cart cart={cart} setCart={setCart} placeOrder={placeOrder} tableNumber={tableNumber} setTableNumber={setTableNumber} />}
            {activeTab === 'admin' && <Admin menuItems={menuItems} fetchMenu={fetchMenu} orders={orders} updateStatus={updateOrderStatus} generateBill={generateBill} deleteOrder={deleteOrder} />}
          </div>
        </>
      )}

      {showBill && selectedOrder && (
        <div className="bill-modal" onClick={() => setShowBill(false)}>
          <div className="bill-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-bill" onClick={() => setShowBill(false)}>×</button>
            <h2>The Red Passport Cafe</h2>
            <div className="bill-divider"></div>
            <div className="bill-info">
              <p><strong>Order ID:</strong> #{selectedOrder._id === 'collective' ? 'COLLECTIVE' : selectedOrder._id.slice(-6)}</p>
              <p><strong>Table Number:</strong> {selectedOrder.tableNumber}</p>
              <p><strong>Date:</strong> {new Date(selectedOrder.createdAt).toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status ${selectedOrder.status}`}>{selectedOrder.status}</span></p>
            </div>
            <div className="bill-divider"></div>
            <table className="bill-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedOrder.items.map((item, i) => {
                  const itemName = item.menuItem?.name || item.customItem?.name || 'Unknown Item';
                  return (
                    <tr key={i}>
                      <td>{itemName}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.price}</td>
                      <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="bill-divider"></div>
            <div className="bill-calculations">
              <div className="pos-calc-row"><span>Subtotal:</span><span>₹{selectedOrder.subtotal?.toFixed(2) || selectedOrder.total}</span></div>
              <div className="pos-calc-row"><span>CGST (2.5%):</span><span>₹{selectedOrder.cgst?.toFixed(2) || '0.00'}</span></div>
              <div className="pos-calc-row"><span>SGST (2.5%):</span><span>₹{selectedOrder.sgst?.toFixed(2) || '0.00'}</span></div>
              <div className="pos-calc-row pos-total"><span><strong>TOTAL:</strong></span><span><strong>₹{selectedOrder.total.toFixed(2)}</strong></span></div>
              <div className="pos-calc-row"><span>Payment Method:</span><span>{selectedOrder.paymentMethod || 'Cash'}</span></div>
            </div>
            <button className="print-bill" onClick={() => window.print()}>Print Bill</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;