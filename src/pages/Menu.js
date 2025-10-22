import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const menuItems = [
    // Coffee Items
    { id: 1, name: 'Classic Latte', description: 'Silky smooth espresso with steamed milk', price: 150, category: 'coffee', image: `${process.env.PUBLIC_URL}/img/latte.jpeg`, badge: 'popular' },
    { id: 2, name: 'Cappuccino', description: 'Classic Italian coffee with frothy milk', price: 140, category: 'coffee', image: `${process.env.PUBLIC_URL}/img/Cappuccino.webp`, badge: 'new' },
    { id: 3, name: 'Espresso', description: 'Strong and concentrated coffee', price: 140, category: 'coffee', image: `${process.env.PUBLIC_URL}/img/espresso.jpg` },
    { id: 4, name: 'Hot Coffee', description: 'Freshly brewed hot coffee, served black', price: 120, category: 'coffee', image: `${process.env.PUBLIC_URL}/img/Hot Choco.jpg` },
    { id: 5, name: 'Caramel Macchiato', description: 'Espresso with vanilla-flavored syrup, steamed milk, and caramel drizzle', price: 160, category: 'coffee', image: `${process.env.PUBLIC_URL}/img/cm.webp`, badge: 'popular' },
    { id: 6, name: 'Black Coffee', description: 'Bold and robust black coffee, served hot', price: 110, category: 'coffee', image: `${process.env.PUBLIC_URL}/img/black coffee.webp` },
    
    // Food Items
    { id: 7, name: 'Breakfast Sandwich', description: 'Eggs, bacon, and cheese on a fresh bagel', price: 180, category: 'food', image: `${process.env.PUBLIC_URL}/img/food.jpg`, badge: 'new' },
    { id: 8, name: 'Homemade Cookies', description: 'Freshly baked chocolate chip cookies, soft and chewy', price: 90, category: 'food', image: `${process.env.PUBLIC_URL}/img/coockies.jpeg` },
    { id: 9, name: 'Fluffy Pancakes', description: 'Stack of golden pancakes with maple syrup and butter', price: 150, category: 'food', image: `${process.env.PUBLIC_URL}/img/pancake.jpg` },
    { id: 10, name: 'Milwaukee', description: 'A rich and creamy coffee-flavored drink with a hint of chocolate', price: 150, category: 'food', image: `${process.env.PUBLIC_URL}/img/Millwaukee.jpg` },
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (item) => {
    // Store item in sessionStorage
    const cartItem = {
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1
    };
    sessionStorage.setItem('selectedItem', JSON.stringify(cartItem));
    // Redirect to order page
    window.location.href = '/order';
  };

  return (
    <div id="menu-page" className="page-content">
      <section className="menu-header">
        <h1>Our Menu</h1>
        <p>Experience our carefully curated selection of coffee and food</p>
      </section>

      {/* Search and Filter Section */}
      <section className="search-filter-section">
        <div className="container">
          <div className="search-container">
            <div className="search-bar">
              <i className="fas fa-search"></i>
              <input 
                type="text" 
                placeholder="Search for your favorite coffee or food..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="category-filter">
            <button 
              className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Items
            </button>
            <button 
              className={`filter-btn ${activeCategory === 'coffee' ? 'active' : ''}`}
              onClick={() => setActiveCategory('coffee')}
            >
              Coffee
            </button>
            <button 
              className={`filter-btn ${activeCategory === 'food' ? 'active' : ''}`}
              onClick={() => setActiveCategory('food')}
            >
              Food
            </button>
          </div>
        </div>
      </section>

      <section className="menu-categories">
        <div className="container">
          {/* Coffee Section */}
          <div className="menu-section">
            <h2>Coffee</h2>
            <div className="menu-items">
              {menuItems
                .filter(item => item.category === 'coffee')
                .map((item) => (
                  <div key={item.id} className="menu-item">
                    {item.badge && <div className={`item-badge ${item.badge}`}>{item.badge}</div>}
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <span className="price">₱{item.price}</span>
                      <button className="buy-now-btn" onClick={() => addToCart(item)}>
                        Buy Now
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Food Section */}
          <div className="menu-section">
            <h2>Food</h2>
            <div className="menu-items">
              {menuItems
                .filter(item => item.category === 'food')
                .map((item) => (
                  <div key={item.id} className="menu-item">
                    {item.badge && <div className={`item-badge ${item.badge}`}>{item.badge}</div>}
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <span className="price">₱{item.price}</span>
                      <button className="buy-now-btn" onClick={() => addToCart(item)}>
                        Buy Now
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="empty-state">
              <i className="fas fa-search"></i>
              <h3>No items found</h3>
              <p>Try adjusting your search or filter criteria</p>
              <button className="btn" onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}>
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Menu;
