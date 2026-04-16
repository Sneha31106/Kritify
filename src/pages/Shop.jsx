import React from 'react';
import { useParams } from 'react-router-dom';
import './Shop.css';

const allProducts = [
  { id: 1, title: 'Radha Krishna Acrylic', artist: 'Meera Devi', price: 3200, category: 'paintings', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=500&q=80' },
  { id: 2, title: 'Sunset Over Ganges', artist: 'Aarav Patel', price: 2800, category: 'paintings', image: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?auto=format&fit=crop&w=500&q=80' },
  { id: 3, title: 'Portrait in Charcoal', artist: 'Nisha Gupta', price: 1500, category: 'sketches', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=500&q=80' },
  { id: 4, title: 'Eyes of the Soul', artist: 'Karan Mehta', price: 1200, category: 'sketches', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=500&q=80' },
  { id: 5, title: 'Diwali Rangoli Set', artist: 'Priya Sharma', price: 800, category: 'rangoli', image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=500&q=80' },
  { id: 6, title: 'Peacock Rangoli', artist: 'Ananya Das', price: 950, category: 'rangoli', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&w=500&q=80' },
  { id: 7, title: 'Toran Wall Hanging', artist: 'Ravi Kumar', price: 650, category: 'festive', image: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?auto=format&fit=crop&w=500&q=80' },
  { id: 8, title: 'Marigold Garlands', artist: 'Sunita Devi', price: 400, category: 'festive', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=500&q=80' },
];

const categoryLabels = {
  paintings: 'Paintings',
  sketches: 'Sketches',
  rangoli: 'Ready Rangoli',
  festive: 'Festive Decor',
};

const Shop = () => {
  const { category } = useParams();
  
  const filtered = category
    ? allProducts.filter(p => p.category === category)
    : allProducts;

  const title = category ? categoryLabels[category] || 'Shop' : 'All Art';

  return (
    <div className="shop-page container">
      <header className="shop-header">
        <h1 className="neon-text">{title}</h1>
        <p className="shop-subtitle">Handcrafted with love by Indian artists</p>
      </header>

      <div className="product-grid">
        {filtered.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-info">
              <h4>{product.title}</h4>
              <p className="artist-name">by {product.artist}</p>
              <div className="product-footer">
                <span className="price">₹{product.price}</span>
                <button className="neon-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
