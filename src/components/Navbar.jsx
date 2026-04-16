import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, ChevronDown, Menu, X, Sun, Moon } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('kritify-theme') || 'dark');
  const navigate = useNavigate();

  useEffect(() => {
    document.body.className = `${theme}-mode`;
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('kritify-theme', newTheme);
    document.body.className = `${newTheme}-mode`;
  };

  const shopCategories = [
    { name: 'Paintings', path: '/shop/paintings' },
    { name: 'Sketches', path: '/shop/sketches' },
    { name: 'Ready Rangoli', path: '/shop/rangoli' },
    { name: 'Festive Decor', path: '/shop/festive' },
  ];

  const handleCategoryClick = (path) => {
    setIsShopOpen(false);
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo neon-text">KRITIFY</Link>

        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          {/* Shop Dropdown */}
          <div
            className="nav-item shop-trigger"
            onMouseEnter={() => setIsShopOpen(true)}
            onMouseLeave={() => setIsShopOpen(false)}
            onClick={() => setIsShopOpen(!isShopOpen)}
          >
            <span className="nav-link">
              Shop <ChevronDown size={14} className={`chevron ${isShopOpen ? 'rotated' : ''}`} />
            </span>
            <div className={`shop-dropdown ${isShopOpen ? 'open' : ''}`}>
              {shopCategories.map((cat) => (
                <button
                  key={cat.name}
                  className="dropdown-item"
                  onClick={() => handleCategoryClick(cat.path)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="search-bar">
            <Search size={16} />
            <input type="text" placeholder="Search art or artists..." />
          </div>

          <Link to="/saved" className="nav-link icon-link">
            <Heart size={18} />
            <span>Saved</span>
          </Link>

          <Link to="/orders" className="nav-link icon-link">
            <ShoppingBag size={18} />
            <span>Orders</span>
          </Link>

          <Link to="/profile" className="nav-link icon-link">
            <User size={18} />
            <span>Profile</span>
          </Link>

          <button onClick={toggleTheme} className="theme-toggle" title="Toggle theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>

        <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
