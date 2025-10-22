import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import MenuCategory from './pages/MenuCategory';
import Contact from './pages/Contact';
import Order from './pages/Order';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="page-container">
      <Header />
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order />} />
          
          {/* Nested Menu Routes */}
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:category" element={<MenuCategory />} />
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
