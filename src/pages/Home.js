import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div id="home-page" className="page-content">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Kapehan Ni Kharl</h1>
        <p>Experience the perfect blend of tradition and innovation in every cup of our premium coffee. Where every sip tells a story of passion, quality, and community.</p>
        <div className="hero-buttons">
          <Link to="/menu" className="btn">Explore Menu</Link>
          <Link to="/contact" className="btn btn-secondary">Visit Us</Link>
        </div>
        <div className="hero-scroll-indicator">
          <i className="fas fa-chevron-down"></i>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured" style={{display: 'block', visibility: 'visible', opacity: 1}}>
        <div className="container">
          <h2 style={{display: 'block', visibility: 'visible', opacity: 1}}>Why Choose Us</h2>
          <div className="features" style={{display: 'grid', visibility: 'visible', opacity: 1}}>
            <div className="feature-card" style={{display: 'flex', visibility: 'visible', opacity: 1}}>
              <i className="fas fa-coffee" style={{display: 'block'}}></i>
              <h3>Premium Quality</h3>
              <p>We source only the finest coffee beans from sustainable farms, ensuring every cup delivers exceptional flavor and aroma.</p>
            </div>
            <div className="feature-card" style={{display: 'flex', visibility: 'visible', opacity: 1}}>
              <i className="fas fa-award" style={{display: 'block'}}></i>
              <h3>Expert Baristas</h3>
              <p>Our skilled baristas craft each cup with precision and care, turning coffee brewing into an art form.</p>
            </div>
            <div className="feature-card" style={{display: 'flex', visibility: 'visible', opacity: 1}}>
              <i className="fas fa-heart" style={{display: 'block'}}></i>
              <h3>Community Focus</h3>
              <p>We're more than a coffee shop - we're a community hub where friendships are made and memories are created.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>Founded with a passion for exceptional coffee, Kapehan ni Kharl began as a dream to bring the finest coffee experience to our community in Laguna.</p>
              <p>We believe that great coffee has the power to bring people together, inspire conversations, and create moments of pure joy. That's why we're committed to serving not just coffee, but an experience that warms both the heart and soul.</p>
              <Link to="/contact" className="btn">Learn More</Link>
            </div>
            <div className="about-image">
              <img src={`${process.env.PUBLIC_URL}/img/black coffee.webp`} alt="Our Coffee Shop" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-text">
                "The best coffee I've ever tasted! The atmosphere is so welcoming and the staff is incredibly friendly."
              </div>
              <div className="testimonial-author">Jan Rhen Garcia</div>
              <div className="testimonial-rating">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">
                "Amazing coffee and even better service. This place has become my daily morning ritual!"
              </div>
              <div className="testimonial-author">Kerwin James Macasunod</div>
              <div className="testimonial-rating">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-text">
                "Perfect spot for studying and working. Great coffee, fast WiFi, and a peaceful environment."
              </div>
              <div className="testimonial-author">Andrei Asnan</div>
              <div className="testimonial-rating">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience Great Coffee?</h2>
          <p>Join us for a coffee experience that goes beyond the ordinary. Visit us today and discover why Kapehan ni Kharl is the talk of the town!</p>
          <div className="cta-buttons">
            <Link to="/menu" className="btn">View Menu</Link>
            <Link to="/contact" className="btn btn-secondary">Get Directions</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
