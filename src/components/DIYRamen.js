import React, { useState } from 'react';

function DIYRamen({ onClose, addToCart }) {
  const [selections, setSelections] = useState({ base: '', noodles: '', toppings: [] });

  const bases = ['Miso', 'Shoyu', 'Vegetable', 'Spicy'];
  const noodles = ['Thin', 'Thick', 'Wavy', 'Flat'];
  const toppings = ['Corn', 'Mushrooms', 'Tofu', 'Seaweed', 'Bamboo Shoots', 'Green Onions', 'Bean Sprouts', 'Bok Choy'];

  const toggleTopping = (topping) => {
    if (selections.toppings.includes(topping)) {
      setSelections({ ...selections, toppings: selections.toppings.filter(t => t !== topping) });
    } else {
      setSelections({ ...selections, toppings: [...selections.toppings, topping] });
    }
  };

  const handleAddToCart = () => {
    if (!selections.base || !selections.noodles) {
      alert('Please select base and noodles');
      return;
    }
    const customRamen = {
      _id: 'diy-' + Date.now(),
      name: `DIY Ramen (${selections.base}, ${selections.noodles}, ${selections.toppings.join(', ')})`,
      price: 450,
      image: '/Images/ramen.jpg',
      available: true
    };
    addToCart(customRamen);
    onClose();
  };

  return (
    <div className="diy-modal">
      <div className="diy-content">
        <h2>Build Your Ramen</h2>
        
        <div className="diy-section">
          <h3>Select Base</h3>
          <div className="diy-options">
            {bases.map(base => (
              <button 
                key={base} 
                className={selections.base === base ? 'selected' : ''}
                onClick={() => setSelections({ ...selections, base })}
              >
                {base}
              </button>
            ))}
          </div>
        </div>

        <div className="diy-section">
          <h3>Select Noodles</h3>
          <div className="diy-options pasta-options">
            {noodles.map(noodle => (
              <button 
                key={noodle} 
                className={`pasta-option ${selections.noodles === noodle ? 'selected' : ''}`}
                onClick={() => setSelections({ ...selections, noodles: noodle })}
              >
                <div className={`pasta-icon pasta-${noodle.toLowerCase()}`}></div>
                <span>{noodle}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="diy-section">
          <h3>Select Toppings (Vegetarian)</h3>
          <div className="diy-options">
            {toppings.map(topping => (
              <button 
                key={topping} 
                className={selections.toppings.includes(topping) ? 'selected' : ''}
                onClick={() => toggleTopping(topping)}
              >
                {topping}
              </button>
            ))}
          </div>
        </div>

        <div className="diy-actions">
          <button onClick={handleAddToCart} className="add-btn">Add to Cart - ₹450</button>
          <button onClick={onClose} className="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default DIYRamen;
