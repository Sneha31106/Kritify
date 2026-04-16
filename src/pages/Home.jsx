import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title neon-text">KRITIFY</h1>
          <p className="hero-subtitle">Where Indian Art Meets the World</p>
          <Link to="/shop" className="neon-btn hero-cta">Explore Art</Link>
        </div>
      </section>

      {/* Categories */}
      <section className="categories container">
        <h2 className="section-title neon-text">Shop by Category</h2>
        <div className="cat-grid">
          {[
            { name: 'Paintings', path: '/shop/paintings', img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=500&q=80' },
            { name: 'Sketches', path: '/shop/sketches', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=500&q=80' },
            { name: 'Rangoli', path: '/shop/rangoli', img: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=500&q=80' },
            { name: 'Festive Decor', path: '/shop/festive', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&w=500&q=80' },
          ].map(cat => (
            <Link to={cat.path} key={cat.name} className="cat-card">
              <img src={cat.img} alt={cat.name} />
              <div className="cat-overlay">
                <h3>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Artists */}
      <section className="featured container">
        <h2 className="section-title neon-text">Featured Artists</h2>
        <div className="artist-row">
          {['Meera Devi', 'Aarav Patel', 'Nisha Gupta', 'Priya Sharma'].map((name) => (
            <div key={name} className="artist-chip">
              <div className="artist-avatar-placeholder">{name[0]}</div>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

