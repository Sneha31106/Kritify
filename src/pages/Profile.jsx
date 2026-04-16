import React, { useState } from 'react';
import { 
  Youtube, Instagram, Facebook, Linkedin, Globe,
  Plus, Camera, LogOut, Languages
} from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [skills, setSkills] = useState(['Oil Painting', 'Digital Art', 'Mandala', 'Watercolor']);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  return (
    <div className="profile-page">
      {/* ===== COVER + AVATAR ===== */}
      <div className="profile-hero">
        <div className="cover-image">
          <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80" alt="Cover" />
          <button className="edit-cover-btn"><Camera size={16} /> Edit Cover</button>
        </div>

        <div className="container profile-header">
          <div className="avatar-wrap">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" alt="Avatar" className="avatar" />
            <button className="edit-avatar-btn"><Camera size={12} /></button>
          </div>

          <div className="identity">
            <h1 className="neon-text">Sneha Sushil</h1>
            <span className="badge">Professional Artist</span>
            <div className="stats">
              <span><strong>1.2k</strong> Followers</span>
              <span><strong>450</strong> Following</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="container profile-content">
        {/* Socials */}
        <div className="socials-row">
          <a href="#" className="social-icon"><Youtube size={18} /></a>
          <a href="#" className="social-icon"><Instagram size={18} /></a>
          <a href="#" className="social-icon"><Facebook size={18} /></a>
          <a href="#" className="social-icon"><Globe size={18} /></a>
          <a href="#" className="social-icon"><Linkedin size={18} /></a>
        </div>

        {/* Bio */}
        <section className="section">
          <h3>Bio</h3>
          <p>Passionate artist exploring the intersection of traditional Indian folk art and modern digital techniques. Creating vibrant masterpieces that tell stories of our cultural heritage.</p>
        </section>

        {/* Skills */}
        <section className="section">
          <h3>Skills</h3>
          <div className="skills-wrap">
            {skills.map(skill => (
              <span key={skill} className="skill-chip">{skill}</span>
            ))}
            <div className="add-skill-input">
              <input 
                type="text" 
                placeholder="+ Add skill" 
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addSkill()}
              />
              <button onClick={addSkill}><Plus size={14} /></button>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="section">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-card">Saved Artists</button>
            <button className="action-card">Payment History</button>
            <button className="action-card">Refer &amp; Earn</button>
            <button className="action-card">Help Center</button>
            <button className="action-card">Become a Supplier</button>
            <button className="action-card">
              <Languages size={16} /> Language
            </button>
          </div>
        </section>

        {/* Logout */}
        <button className="logout-btn">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
