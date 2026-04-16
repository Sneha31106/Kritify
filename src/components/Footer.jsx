import React from 'react';
import { Instagram, Send } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="neon-text">KRITIFY</h2>
          <p>The heartbeat of Indian artistry.</p>
        </div>
        <div className="footer-links">
          <a href="/shop/paintings">Paintings</a>
          <a href="/shop/sketches">Sketches</a>
          <a href="/shop/rangoli">Rangoli</a>
          <a href="/shop/festive">Festive</a>
        </div>
        <div className="footer-newsletter">
          <div className="nl-input">
            <input type="email" placeholder="Your email" />
            <button><Send size={16} /></button>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Kritify India</p>
        <a href="#"><Instagram size={16} /></a>
      </div>
    </footer>
  );
};

export default Footer;
