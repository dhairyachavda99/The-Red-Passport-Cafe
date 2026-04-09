import React, { useState } from 'react';
import DIYRamen from './DIYRamen.jsx';

const categoryImages = {
  'Coffee': '/Images/coffee.webp',
  'Cold Coffee': '/Images/cold-coffee.jpg',
  'Mocktails': '/Images/Mocktail.jpg',
  'Soups': '/Images/soup.jpg',
  'Appetizers': '/Images/appetizers.jpeg',
  'Burgers': '/Images/burger.jpg',
  'Sandwiches': '/Images/sandwich.jpg',
  'Toasts': '/Images/Toast.png',
  'Fries': '/Images/fries.jpeg',
  'Pasta': '/Images/pasta.jpg',
  'Pizza': '/Images/pizza.jpg',
  'Mexican': '/Images/mexican.jpg',
  'Sizzlers': '/Images/sizzler.avif',
  'Thai': '/Images/thai.jpg',
  'Ramen': '/Images/ramen.jpg',
  'Sushi': '/Images/Sushi.jpg',
  'Rice and Noodles': '/Images/rice-noodles.jpg',
  'Desserts': '/Images/Dessert.webp'
};

const pastaTypes = ['Penne', 'Fusilli', 'Spaghetti', 'Fettuccine', 'Farfalle', 'Gnocchi', 'Linguine', 'Ravioli', 'Cavatelli'];

function Menu({ items, addToCart, selectedCategory, setSelectedCategory, cart, updateCartQuantity, setActiveTab }) {
  const [selectedPastaType, setSelectedPastaType] = useState({});
  const [showDIYRamen, setShowDIYRamen] = useState(false);
  const categories = [...new Set(items.map(item => item.category))];

  const getCartQuantity = (itemId) => {
    const cartItem = cart.find(c => c._id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = (item) => {
    if (item.name === 'DIY Ramen') {
      setShowDIYRamen(true);
      return;
    }
    if (selectedCategory === 'Pasta') {
      const pastaType = selectedPastaType[item._id];
      if (!pastaType) {
        showCustomAlert('Please select a pasta type');
        return;
      }
      addToCart({ ...item, name: `${item.name} (${pastaType})` });
    } else {
      addToCart(item);
    }
  };

  const showCustomAlert = (message) => {
    const alertBox = document.createElement('div');
    alertBox.className = 'custom-alert-center';
    alertBox.textContent = message;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 3000);
  };

  if (!selectedCategory) {
    return (
      <div className="menu">
        <h2>Select a Category</h2>
        <div className="category-grid">
          {categories.map(category => (
            <div key={category} className="category-card" onClick={() => setSelectedCategory(category)}>
              <img src={categoryImages[category]} alt={category} />
              <h3>{category}</h3>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="menu">
      {showDIYRamen && <DIYRamen onClose={() => setShowDIYRamen(false)} addToCart={addToCart} />}
      <button className="back-btn" onClick={() => setSelectedCategory(null)}>← Back to Categories</button>
      <h2>{selectedCategory}</h2>
      <div className="items-grid">
        {items.filter(item => item.category === selectedCategory).map(item => {
          const quantity = getCartQuantity(item._id);
          return (
            <div key={item._id} className="menu-item">
              <img src={item.image} alt={item.name} />
              <div className="menu-item-content">
                <h4>{item.name}</h4>
                <p className="price">₹{item.price}</p>
                {item.description && item.description.trim() && (
                  <p className="item-description">{item.description}</p>
                )}
                {item.ingredients && item.ingredients.trim() && (
                  <p className="item-ingredients"><strong>Ingredients:</strong> {item.ingredients}</p>
                )}
              </div>
              <div className="menu-item-actions">
              {selectedCategory === 'Pasta' && (
                <select 
                  value={selectedPastaType[item._id] || ''} 
                  onChange={(e) => setSelectedPastaType({...selectedPastaType, [item._id]: e.target.value})}
                  className="pasta-select"
                >
                  <option value="">Select Pasta Type</option>
                  {pastaTypes.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              )}
              {quantity === 0 ? (
                <button onClick={() => handleAddToCart(item)} disabled={!item.available}>
                  {item.available ? 'Add to Cart' : 'Unavailable'}
                </button>
              ) : (
                <>
                  <div className="quantity-controls">
                    <button onClick={() => updateCartQuantity(item._id, -1)}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => updateCartQuantity(item._id, 1)}>+</button>
                  </div>
                  <button className="move-to-cart" onClick={() => setActiveTab('cart')}>Move to Cart</button>
                </>
              )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Menu;