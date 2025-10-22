import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Order = () => {
  const [cart, setCart] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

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

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCustomerInfoChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 3000);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate order submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setCart([]);
      setCustomerInfo({ name: '', email: '', phone: '', address: '' });
      
      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="page-content">
      {/* Hero Section */}
      <section className="order-hero">
        <div className="container">
          <h1>Place Your Order</h1>
          <p>Select your favorite items and we'll prepare them fresh for you!</p>
        </div>
      </section>

      <div className="container">
        <div className="order-layout">
          {/* Menu Items Section */}
          <div className="order-menu-section">
            <div className="section-header">
              <h2>
                <i className="fas fa-coffee"></i> Our Menu
              </h2>
              <p>Click "Add to Cart" to select your favorites</p>
            </div>

            {/* Coffee Items */}
            <div className="menu-category">
              <h3>☕ Coffee</h3>
              <div className="order-menu-grid">
                {menuItems
                  .filter(item => item.category === 'coffee')
                  .map((item) => (
                    <div key={item.id} className="order-menu-item">
                      <div className="order-item-image">
                        <img src={item.image} alt={item.name} />
                        {item.badge && <span className={`order-badge ${item.badge}`}>{item.badge}</span>}
                      </div>
                      <div className="order-item-content">
                        <h4>{item.name}</h4>
                        <p>{item.description}</p>
                        <div className="order-item-footer">
                          <span className="order-price">₱{item.price}</span>
                          <button 
                            className="order-add-btn"
                            onClick={() => addToCart(item)}
                          >
                            <i className="fas fa-plus"></i> Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Food Items */}
            <div className="menu-category">
              <h3>🍔 Food</h3>
              <div className="order-menu-grid">
                {menuItems
                  .filter(item => item.category === 'food')
                  .map((item) => (
                    <div key={item.id} className="order-menu-item">
                      <div className="order-item-image">
                        <img src={item.image} alt={item.name} />
                        {item.badge && <span className={`order-badge ${item.badge}`}>{item.badge}</span>}
                      </div>
                      <div className="order-item-content">
                        <h4>{item.name}</h4>
                        <p>{item.description}</p>
                        <div className="order-item-footer">
                          <span className="order-price">₱{item.price}</span>
                          <button 
                            className="order-add-btn"
                            onClick={() => addToCart(item)}
                          >
                            <i className="fas fa-plus"></i> Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Cart Section */}
          <div className="order-cart-section">
            <div className="cart-card">
              <div className="cart-header">
                <h2>
                  <i className="fas fa-shopping-cart"></i> Your Order
                </h2>
                <span className="cart-count">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</span>
              </div>

              {cart.length === 0 ? (
                <div className="cart-empty">
                  <i className="fas fa-shopping-cart"></i>
                  <p>Your cart is empty</p>
                  <p className="cart-empty-hint">Add items from the menu to get started</p>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item) => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-image">
                          <img src={item.image} alt={item.name} />
                        </div>
                        <div className="cart-item-details">
                          <h4>{item.name}</h4>
                          <p>₱{item.price} each</p>
                        </div>
                        <div className="cart-item-controls">
                          <button 
                            className="quantity-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <i className="fas fa-minus"></i>
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            className="quantity-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <i className="fas fa-plus"></i>
                          </button>
                          <button 
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary">
                    <div className="cart-total">
                      <span>Total:</span>
                      <span className="total-amount">₱{getTotalPrice()}</span>
                    </div>
                  </div>

                  {/* Customer Information Form */}
                  <div className="customer-form">
                    <h3>
                      <i className="fas fa-user"></i> Delivery Information
                    </h3>
                    
                    {submitStatus === 'error' && (
                      <div className="alert alert-error">
                        <i className="fas fa-exclamation-circle"></i>
                        Please add items to your cart first!
                      </div>
                    )}

                    {submitStatus === 'success' && (
                      <div className="alert alert-success">
                        <i className="fas fa-check-circle"></i>
                        Order placed successfully! We'll contact you soon.
                      </div>
                    )}

                    <form onSubmit={handleSubmitOrder}>
                      <div className="form-group">
                        <label htmlFor="name">
                          <i className="fas fa-user"></i> Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={customerInfo.name}
                          onChange={handleCustomerInfoChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">
                          <i className="fas fa-envelope"></i> Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={customerInfo.email}
                          onChange={handleCustomerInfoChange}
                          placeholder="your.email@example.com"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone">
                          <i className="fas fa-phone"></i> Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={customerInfo.phone}
                          onChange={handleCustomerInfoChange}
                          placeholder="0999 123 4567"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="address">
                          <i className="fas fa-map-marker-alt"></i> Delivery Address *
                        </label>
                        <textarea
                          id="address"
                          name="address"
                          rows="3"
                          value={customerInfo.address}
                          onChange={handleCustomerInfoChange}
                          placeholder="Enter your complete delivery address"
                          required
                        ></textarea>
                      </div>

                      <button 
                        type="submit" 
                        className="order-submit-btn"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <i className="fas fa-spinner fa-spin"></i> Processing...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-check"></i> Place Order
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Back to Menu Link */}
        <div className="back-to-menu">
          <Link to="/menu" className="btn btn-secondary">
            <i className="fas fa-arrow-left"></i> Back to Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Order;
