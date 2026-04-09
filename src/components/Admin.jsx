import React, { useState } from 'react';
import POS from './POS.jsx';

function Admin({ menuItems, fetchMenu, orders, updateStatus, generateBill, deleteOrder }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeSection, setActiveSection] = useState(null);
  const [newItem, setNewItem] = useState({ name: '', category: '', price: '', image: '', imageFile: null, description: '', ingredients: '' });
  const [editingItem, setEditingItem] = useState(null);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const categories = ['Coffee', 'Cold Coffee', 'Mocktails', 'Soups', 'Appetizers', 'Burgers', 'Sandwiches', 'Toasts', 'Fries', 'Pasta', 'Pizza', 'Mexican', 'Sizzlers', 'Thai', 'Ramen', 'Sushi', 'Rice and Noodles', 'Desserts'];
  const [users, setUsers] = useState([
    { id: 1, name: 'Dhairya', role: 'Admin', email: 'dhairya@cafe.com', password: 'dhairya99' },
    { id: 2, name: 'Staff 1', role: 'Staff', email: 'staff1@cafe.com', password: 'staff123' }
  ]);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Staff', password: '' });
  const [editingUser, setEditingUser] = useState(null);
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [showBillModal, setShowBillModal] = useState(false);
  const [currentBill, setCurrentBill] = useState(null);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showEditItemModal, setShowEditItemModal] = useState(false);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('success');

  const fetchOrders = async () => {
    // Trigger parent refresh if needed
  };

  const showCustomAlert = (message, type = 'success') => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleLogin = () => {
    if (username === 'dhairya' && password === 'dhairya99') {
      setIsLoggedIn(true);
      showCustomAlert('Login successful!', 'success');
    } else {
      showCustomAlert('Invalid credentials', 'error');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setActiveSection(null);
  };

  const addMenuItem = async () => {
    if (!newItem.name || !newItem.category || !newItem.price || !newItem.imageFile) {
      showCustomAlert('Please fill all required fields and upload an image', 'error');
      return;
    }
    
    const formData = new FormData();
    formData.append('name', newItem.name);
    formData.append('category', newItem.category);
    formData.append('price', newItem.price);
    formData.append('description', newItem.description || '');
    formData.append('ingredients', newItem.ingredients || '');
    formData.append('available', true);
    formData.append('image', newItem.imageFile);
    
    try {
      const response = await fetch('http://localhost:5000/api/menu', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      
      setNewItem({ name: '', category: '', price: '', image: '', imageFile: null, description: '', ingredients: '' });
      setShowAddItemModal(false);
      fetchMenu();
      showCustomAlert('Menu item added successfully!', 'success');
    } catch (error) {
      console.error('Error adding item:', error);
      showCustomAlert('Error adding menu item', 'error');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewItem({ ...newItem, imageFile: file, image: `/Images/${file.name}` });
    }
  };

  const deleteMenuItem = async (id) => {
    setDeleteTarget({ type: 'menuItem', id, name: menuItems.find(item => item._id === id)?.name });
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      if (deleteTarget.type === 'menuItem') {
        await fetch(`http://localhost:5000/api/menu/${deleteTarget.id}`, { method: 'DELETE' });
        fetchMenu();
        showCustomAlert('Menu item deleted successfully!', 'success');
      }
    } catch (error) {
      showCustomAlert('Error deleting item', 'error');
    }
    setShowDeleteConfirm(false);
    setDeleteTarget(null);
  };

  const updateMenuItem = async () => {
    const formData = new FormData();
    formData.append('name', editingItem.name);
    formData.append('category', editingItem.category);
    formData.append('price', editingItem.price);
    formData.append('description', editingItem.description || '');
    formData.append('ingredients', editingItem.ingredients || '');
    formData.append('available', true);
    if (editingItem.imageFile) {
      formData.append('image', editingItem.imageFile);
    }
    try {
      await fetch(`http://localhost:5000/api/menu/${editingItem._id}`, {
        method: 'PUT',
        body: formData
      });
      setEditingItem(null);
      setShowEditItemModal(false);
      fetchMenu();
      showCustomAlert('Menu item updated successfully!', 'success');
    } catch (error) {
      showCustomAlert('Error updating menu item', 'error');
    }
  };

  const handleGenerateBill = (order) => {
    // Calculate bill details for non-POS orders
    const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cgst = subtotal * 0.025; // 2.5% CGST
    const sgst = subtotal * 0.025; // 2.5% SGST
    const total = subtotal + cgst + sgst;
    
    const billOrder = {
      ...order,
      subtotal: order.subtotal || subtotal,
      cgst: order.cgst || cgst,
      sgst: order.sgst || sgst,
      total: order.total || total,
      paymentMethod: order.paymentMethod || 'Cash'
    };
    
    setCurrentBill(billOrder);
    setShowBillModal(true);
  };

  const printBill = () => {
    window.print();
  };

  if (!isLoggedIn) {
    return (
      <div className="admin">
        <h2>Admin Login</h2>
        <div className="login-form">
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      </div>
    );
  }

  if (!activeSection) {
    return (
      <div className="admin">
        <div className="admin-header">
          <h2>Admin Panel</h2>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
        <div className="admin-dashboard">
          <div className="dashboard-card" onClick={() => setActiveSection('users')}>
            <h3>User Management</h3>
            <p>Manage staff and users</p>
          </div>
          <div className="dashboard-card" onClick={() => setActiveSection('menu')}>
            <h3>Menu Management</h3>
            <p>Add, edit, delete menu items</p>
          </div>
          <div className="dashboard-card" onClick={() => setActiveSection('orders')}>
            <h3>Order Management</h3>
            <p>View and manage orders</p>
          </div>
          <div className="dashboard-card" onClick={() => setActiveSection('pos')}>
            <h3>POS / Billing</h3>
            <p>Generate bills for tables</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin">
      <div className="admin-header">
        <button onClick={() => setActiveSection(null)} className="back-btn">← Back to Dashboard</button>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      {activeSection === 'users' && (
        <div className="admin-section">
          <h2>User Management</h2>
          <button onClick={() => setShowAddUserModal(true)} className="add-btn">Add New User</button>
          <div className="user-list">
            {users.map(user => (
              <div key={user.id} className="user-card">
                <div style={{display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center'}}>
                  <div>
                    <h4>{user.name}</h4>
                    <p>{user.email}</p>
                    <span className="role-badge">{user.role}</span>
                  </div>
                  <button onClick={() => setEditingUser(user)}>Change Password</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'menu' && (
        <div className="admin-section">
          <h2>Menu Management</h2>
          <button onClick={() => setShowAddItemModal(true)} className="add-btn">Add New Item</button>
          <div className="admin-items">
            {menuItems.map(item => (
              <div key={item._id} className="admin-item">
                <span>{item.name} - {item.category} - ₹{item.price}</span>
                <div>
                  <button onClick={() => { setEditingItem(item); setShowEditItemModal(true); }} style={{background: '#006064', marginRight: '0.5rem'}}>Edit</button>
                  <button onClick={() => deleteMenuItem(item._id)} style={{background: '#d32f2f'}}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'orders' && (
        <div className="admin-section">
          <h2>Order Management</h2>
          {orders.map(order => (
            <div key={order._id} className={`order-card ${order.status}`}>
              <div className="order-header">
                <span>Table #{order.tableNumber} - Order #{order._id.slice(-6)}</span>
                <span className={`status ${order.status}`}>{order.status}</span>
              </div>
              <div className="order-items">
                {order.items.map((item, i) => {
                  const itemName = item.menuItem?.name || item.customItem?.name || 'Unknown Item';
                  return (
                    <div key={i}>{itemName} x{item.quantity} - ₹{item.price * item.quantity}</div>
                  );
                })}
              </div>
              <div className="order-footer">
                <strong>Total: ₹{order.total}</strong>
                {order.status === 'pending' && (
                  <div>
                    <button onClick={() => updateStatus(order._id, 'completed')}>Complete</button>
                    <button onClick={() => updateStatus(order._id, 'cancelled')}>Cancel</button>
                  </div>
                )}
                {order.status === 'completed' && (
                  <div>
                    <button onClick={() => handleGenerateBill(order)} className="generate-bill-btn">Generate Bill</button>
                    <button onClick={() => deleteOrder(order._id)} className="clear-order-btn">Clear</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeSection === 'pos' && (
        <div className="admin-section">
          <h2>POS / Billing</h2>
          <POS menuItems={menuItems} orders={orders} fetchOrders={fetchOrders} />
        </div>
      )}

      {showBillModal && currentBill && (
        <div className="bill-modal">
          <div className="bill-content">
            <button className="close-bill" onClick={() => setShowBillModal(false)}>×</button>
            <h2>THE RED PASSPORT CAFE</h2>
            <div className="bill-divider"></div>
            <div className="bill-info">
              <p><strong>Order ID:</strong> #{currentBill._id.slice(-6)}</p>
              <p><strong>Table:</strong> #{currentBill.tableNumber}</p>
              <p><strong>Date:</strong> {new Date(currentBill.createdAt).toLocaleString()}</p>
            </div>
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
                {currentBill.items.map((item, i) => {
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
              <div className="pos-calc-row"><span>Subtotal:</span><span>₹{currentBill.subtotal?.toFixed(2) || (currentBill.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)).toFixed(2)}</span></div>
              {currentBill.discount && <div className="pos-calc-row"><span>Discount ({currentBill.discount}%):</span><span>-₹{(currentBill.subtotal * currentBill.discount / 100).toFixed(2)}</span></div>}
              <div className="pos-calc-row"><span>CGST (2.5%):</span><span>₹{currentBill.cgst?.toFixed(2) || ((currentBill.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)) * 0.025).toFixed(2)}</span></div>
              <div className="pos-calc-row"><span>SGST (2.5%):</span><span>₹{currentBill.sgst?.toFixed(2) || ((currentBill.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)) * 0.025).toFixed(2)}</span></div>
              <div className="pos-calc-row pos-total"><span><strong>TOTAL:</strong></span><span><strong>₹{currentBill.total.toFixed(2)}</strong></span></div>
              <div className="pos-calc-row"><span>Payment Method:</span><span>{currentBill.paymentMethod || 'Cash'}</span></div>
            </div>
            <button className="print-bill" onClick={printBill}>Print Bill</button>
          </div>
        </div>
      )}

      {/* Add Item Modal */}
      {showAddItemModal && (
        <div className="admin-modal-overlay" onClick={() => setShowAddItemModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Add New Menu Item</h3>
              <button className="close-btn" onClick={() => setShowAddItemModal(false)}>×</button>
            </div>
            <div className="admin-modal-body">
              <input placeholder="Name" value={newItem.name} onChange={(e) => setNewItem({...newItem, name: e.target.value})} />
              {showNewCategory ? (
                <div style={{display: 'flex', gap: '0.5rem'}}>
                  <input placeholder="New Category" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} />
                  <button onClick={() => { setNewItem({...newItem, category: newCategoryName}); setShowNewCategory(false); setNewCategoryName(''); }}>Add</button>
                  <button onClick={() => setShowNewCategory(false)}>Cancel</button>
                </div>
              ) : (
                <select value={newItem.category} onChange={(e) => e.target.value === 'new' ? setShowNewCategory(true) : setNewItem({...newItem, category: e.target.value})}>
                  <option value="">Select Category</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  <option value="new">+ New Category</option>
                </select>
              )}
              <input placeholder="Price" type="number" value={newItem.price} onChange={(e) => setNewItem({...newItem, price: e.target.value})} />
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              <textarea placeholder="Description" value={newItem.description} onChange={(e) => setNewItem({...newItem, description: e.target.value})} className="admin-textarea" />
              <textarea placeholder="Ingredients" value={newItem.ingredients} onChange={(e) => setNewItem({...newItem, ingredients: e.target.value})} className="admin-textarea" />
            </div>
            <div className="admin-modal-footer">
              <button onClick={addMenuItem} className="save-btn">Add Item</button>
              <button onClick={() => setShowAddItemModal(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Item Modal */}
      {showEditItemModal && editingItem && (
        <div className="admin-modal-overlay" onClick={() => setShowEditItemModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Edit Menu Item</h3>
              <button className="close-btn" onClick={() => setShowEditItemModal(false)}>×</button>
            </div>
            <div className="admin-modal-body">
              <input placeholder="Name" value={editingItem.name} onChange={(e) => setEditingItem({...editingItem, name: e.target.value})} />
              <select value={editingItem.category} onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}>
                <option value="">Select Category</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <input placeholder="Price" value={editingItem.price} type="number" onChange={(e) => setEditingItem({...editingItem, price: e.target.value})} />
              <input type="file" accept="image/*" onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setEditingItem({...editingItem, imageFile: file, image: `/Images/${file.name}`});
                }
              }} />
              <textarea placeholder="Description" value={editingItem.description || ''} onChange={(e) => setEditingItem({...editingItem, description: e.target.value})} className="admin-textarea" />
              <textarea placeholder="Ingredients" value={editingItem.ingredients || ''} onChange={(e) => setEditingItem({...editingItem, ingredients: e.target.value})} className="admin-textarea" />
            </div>
            <div className="admin-modal-footer">
              <button onClick={updateMenuItem} className="save-btn">Save Changes</button>
              <button onClick={() => setShowEditItemModal(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="admin-modal-overlay" onClick={() => setShowAddUserModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Add New User</h3>
              <button className="close-btn" onClick={() => setShowAddUserModal(false)}>×</button>
            </div>
            <div className="admin-modal-body">
              <input placeholder="Name" value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} />
              <input placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} />
              <input placeholder="Password" type="password" value={newUser.password} onChange={(e) => setNewUser({...newUser, password: e.target.value})} />
              <select value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value})}>
                <option value="Staff">Staff</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <div className="admin-modal-footer">
              <button onClick={() => { 
                setUsers([...users, {...newUser, id: users.length + 1}]); 
                setNewUser({ name: '', email: '', role: 'Staff', password: '' }); 
                setShowAddUserModal(false);
                showCustomAlert('User added successfully!', 'success');
              }} className="save-btn">Add User</button>
              <button onClick={() => setShowAddUserModal(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && deleteTarget && (
        <div className="admin-modal-overlay">
          <div className="admin-modal delete-modal">
            <div className="admin-modal-header">
              <h3>Confirm Delete</h3>
            </div>
            <div className="admin-modal-body">
              <p>Are you sure you want to delete <strong>{deleteTarget.name}</strong>?</p>
              <p>This action cannot be undone.</p>
            </div>
            <div className="admin-modal-footer">
              <button onClick={confirmDelete} className="delete-btn">Delete</button>
              <button onClick={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Password Modal */}
      {editingUser && (
        <div className="admin-modal-overlay" onClick={() => setEditingUser(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Change Password - {editingUser.name}</h3>
              <button className="close-btn" onClick={() => setEditingUser(null)}>×</button>
            </div>
            <div className="admin-modal-body">
              <input value={editingUser.password} type="password" placeholder="New Password" onChange={(e) => setEditingUser({...editingUser, password: e.target.value})} />
            </div>
            <div className="admin-modal-footer">
              <button className="save-btn" onClick={() => { 
                setUsers(users.map(u => u.id === editingUser.id ? editingUser : u)); 
                setEditingUser(null);
                showCustomAlert('Password updated successfully!', 'success');
              }}>Save</button>
              <button className="cancel-btn" onClick={() => setEditingUser(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Alert */}
      {showAlert && (
        <div className={`custom-alert ${alertType}`}>
          {alertMessage}
        </div>
      )}
    </div>
  );
}

export default Admin;