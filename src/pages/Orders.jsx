import React, { useState } from 'react';
import { Truck, CircleCheck, Package, Heart, Plus, Minus, ChevronRight } from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [orders, setOrders] = useState([
    { id: 'ORD-101', title: 'Vibrant Mandala Painting', artist: 'Rajesh Kumar', price: 2499, quantity: 1, status: 'upcoming', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=300' },
    { id: 'ORD-102', title: 'Hand-drawn Charcoal Sketch', artist: 'Anjali Sharma', price: 1500, quantity: 1, status: 'delivered', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=300' },
  ]);

  const updateQty = (id, delta) => {
    setOrders(orders.map(o => o.id === id ? { ...o, quantity: Math.max(1, o.quantity + delta) } : o));
  };

  const filtered = orders.filter(o => o.status === activeTab || (activeTab === 'history'));

  return (
    <div className="orders-page container">
      <h1 className="neon-text page-title">My Orders</h1>

      <div className="order-tabs">
        {[
          { key: 'upcoming', icon: <Truck size={16} />, label: 'Upcoming' },
          { key: 'delivered', icon: <CircleCheck size={16} />, label: 'Delivered' },
          { key: 'history', icon: <Package size={16} />, label: 'History' },
        ].map(tab => (
          <button key={tab.key} className={`tab ${activeTab === tab.key ? 'active' : ''}`} onClick={() => setActiveTab(tab.key)}>
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div className="order-list">
        {filtered.length > 0 ? filtered.map(order => (
          <div key={order.id} className="order-card">
            <img src={order.image} alt={order.title} className="order-img" />
            <div className="order-info">
              <span className="order-id">{order.id}</span>
              <h4>{order.title}</h4>
              <p>by {order.artist}</p>
              <span className="order-price">₹{order.price * order.quantity}</span>
            </div>
            <div className="order-actions">
              <div className="qty-control">
                <button onClick={() => updateQty(order.id, -1)}><Minus size={12} /></button>
                <span>{order.quantity}</span>
                <button onClick={() => updateQty(order.id, 1)}><Plus size={12} /></button>
              </div>
              <button className="wishlist-btn"><Heart size={16} /></button>
              <button className="neon-btn track-btn">Track <ChevronRight size={14} /></button>
            </div>
          </div>
        )) : (
          <p className="empty">No orders here yet.</p>
        )}
      </div>
    </div>
  );
};

export default Orders;
