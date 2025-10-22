import React from 'react';

const About = () => {
  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <h1 className="display-4 text-center mb-5">About Kapehan ni Kharl</h1>
          
          <div className="row mb-5">
            <div className="col-md-6">
              <img 
                src={`${process.env.PUBLIC_URL}/img/Millwaukee.jpg`}
                alt="Coffee Shop Interior" 
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <div>
                <h3>Our Story</h3>
                <p className="lead">
                  Founded with a passion for exceptional coffee and warm hospitality, 
                  Kapehan ni Kharl has been serving the community since 2020.
                </p>
                <p>
                  We believe that every cup of coffee tells a story, and we're committed 
                  to providing you with an experience that goes beyond just great taste.
                </p>
              </div>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-md-6 order-md-2">
              <img 
                src={`${process.env.PUBLIC_URL}/img/food.jpg`}
                alt="Fresh Food" 
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6 order-md-1 d-flex align-items-center">
              <div>
                <h3>Our Mission</h3>
                <p>
                  To create a welcoming space where people can enjoy premium coffee, 
                  delicious food, and meaningful connections. We source our beans 
                  ethically and prepare our food with fresh, local ingredients.
                </p>
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Ethically sourced coffee beans</li>
                  <li><i className="fas fa-check text-success me-2"></i>Fresh, local ingredients</li>
                  <li><i className="fas fa-check text-success me-2"></i>Expertly trained baristas</li>
                  <li><i className="fas fa-check text-success me-2"></i>Community-focused approach</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="mb-4">Visit Us Today</h3>
            <p className="lead">
              Come experience the warmth and quality that makes Kapehan ni Kharl 
              your perfect coffee destination.
            </p>
            <div className="row mt-4">
              <div className="col-md-4">
                <h5>Opening Hours</h5>
                <p>
                  Monday - Friday: 6:00 AM - 10:00 PM<br />
                  Saturday - Sunday: 7:00 AM - 11:00 PM
                </p>
              </div>
              <div className="col-md-4">
                <h5>Location</h5>
                <p>
                  123 Coffee Street<br />
                  Manila, Philippines
                </p>
              </div>
              <div className="col-md-4">
                <h5>Contact</h5>
                <p>
                  Phone: +63 2 1234 5678<br />
                  Email: info@kapehan.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
