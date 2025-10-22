import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 text-center">
          <div className="error-page">
            <h1 className="display-1 fw-bold text-primary">404</h1>
            <h2 className="h3 mb-3">Oops! Page Not Found</h2>
            <p className="lead mb-4">
              The page you're looking for doesn't exist or has been moved.
            </p>
            
            <div className="mb-4">
              <img 
                src={`${process.env.PUBLIC_URL}/img/black coffee.webp`}
                alt="Coffee" 
                className="img-fluid rounded"
                style={{ maxHeight: '200px', objectFit: 'cover' }}
              />
            </div>
            
            <p className="text-muted mb-4">
              Don't worry! Our baristas are brewing something special for you. 
              Let's get you back to enjoying great coffee.
            </p>
            
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Link to="/" className="btn btn-primary btn-lg">
                <i className="fas fa-home me-2"></i>
                Go Home
              </Link>
              <Link to="/menu" className="btn btn-outline-primary btn-lg">
                <i className="fas fa-coffee me-2"></i>
                Browse Menu
              </Link>
            </div>
            
            <div className="mt-5">
              <h5>Popular Pages</h5>
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                <Link to="/about" className="btn btn-sm btn-outline-secondary">
                  About Us
                </Link>
                <Link to="/contact" className="btn btn-sm btn-outline-secondary">
                  Contact
                </Link>
                <Link to="/order" className="btn btn-sm btn-outline-secondary">
                  Order Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
