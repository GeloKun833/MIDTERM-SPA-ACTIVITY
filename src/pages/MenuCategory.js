import React from 'react';
import { useParams, Link } from 'react-router-dom';

const MenuCategory = () => {
  const { category } = useParams();

  const menuData = {
    coffee: {
      title: 'Coffee Menu',
      description: 'Premium coffee beverages made with the finest beans',
      items: [
        {
          name: 'Espresso',
          description: 'Rich and bold single shot of pure coffee',
          price: '₱45',
          image: `${process.env.PUBLIC_URL}/img/espresso.jpg`
        },
        {
          name: 'Americano',
          description: 'Espresso with hot water for a clean, smooth taste',
          price: '₱55',
          image: `${process.env.PUBLIC_URL}/img/black coffee.webp`
        },
        {
          name: 'Cappuccino',
          description: 'Perfect balance of espresso, steamed milk, and foam',
          price: '₱65',
          image: `${process.env.PUBLIC_URL}/img/Cappuccino.webp`
        },
        {
          name: 'Latte',
          description: 'Smooth espresso with steamed milk and light foam',
          price: '₱70',
          image: `${process.env.PUBLIC_URL}/img/latte.jpeg`
        },
        {
          name: 'Mocha',
          description: 'Espresso with chocolate and steamed milk',
          price: '₱75',
          image: `${process.env.PUBLIC_URL}/img/cm.webp`
        },
        {
          name: 'Hot Chocolate',
          description: 'Rich and creamy hot chocolate topped with marshmallows',
          price: '₱60',
          image: `${process.env.PUBLIC_URL}/img/Hot Choco.jpg`
        }
      ]
    },
    food: {
      title: 'Food Menu',
      description: 'Delicious meals and snacks to complement your coffee',
      items: [
        {
          name: 'Pancakes',
          description: 'Fluffy pancakes served with butter and syrup',
          price: '₱120',
          image: `${process.env.PUBLIC_URL}/img/pancake.jpg`
        },
        {
          name: 'Club Sandwich',
          description: 'Triple-decker sandwich with turkey, bacon, and fresh vegetables',
          price: '₱150',
          image: `${process.env.PUBLIC_URL}/img/food.jpg`
        },
        {
          name: 'Caesar Salad',
          description: 'Fresh romaine lettuce with parmesan cheese and croutons',
          price: '₱130',
          image: `${process.env.PUBLIC_URL}/img/food.jpg`
        },
        {
          name: 'Chicken Wrap',
          description: 'Grilled chicken with vegetables in a tortilla wrap',
          price: '₱140',
          image: `${process.env.PUBLIC_URL}/img/food.jpg`
        }
      ]
    },
    desserts: {
      title: 'Desserts Menu',
      description: 'Sweet treats and desserts to satisfy your cravings',
      items: [
        {
          name: 'Chocolate Chip Cookies',
          description: 'Freshly baked cookies with premium chocolate chips',
          price: '₱35',
          image: `${process.env.PUBLIC_URL}/img/coockies.jpeg`
        },
        {
          name: 'Blueberry Muffin',
          description: 'Moist muffin filled with fresh blueberries',
          price: '₱45',
          image: `${process.env.PUBLIC_URL}/img/coockies.jpeg`
        },
        {
          name: 'Croissant',
          description: 'Buttery and flaky French pastry',
          price: '₱40',
          image: `${process.env.PUBLIC_URL}/img/coockies.jpeg`
        }
      ]
    }
  };

  const categoryData = menuData[category];

  if (!categoryData) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h1>Category not found</h1>
          <Link to="/menu" className="btn btn-primary">Back to Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/menu">Menu</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {categoryData.title}
          </li>
        </ol>
      </nav>

      <div className="text-center mb-5">
        <h1 className="display-4">{categoryData.title}</h1>
        <p className="lead">{categoryData.description}</p>
      </div>

      <div className="row">
        {categoryData.items.map((item, index) => (
          <div key={index} className="col-lg-6 col-md-6 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="row g-0">
                <div className="col-md-4">
                  <img 
                    src={item.image} 
                    className="img-fluid rounded-start h-100" 
                    alt={item.name}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <h5 className="card-title">{item.name}</h5>
                      <span className="badge bg-success fs-6">{item.price}</span>
                    </div>
                    <p className="card-text">{item.description}</p>
                    <button className="btn btn-primary btn-sm">
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <Link to="/menu" className="btn btn-outline-primary me-3">
          Back to Menu
        </Link>
        <Link to="/order" className="btn btn-primary">
          Place Order
        </Link>
      </div>
    </div>
  );
};

export default MenuCategory;
