import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ activePage, setActivePage, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'sellers', label: 'Sellers', icon: '🏪' },
    { id: 'reviews', label: 'Reviews', icon: '⭐' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'products', label: 'Products', icon: '📦' },
  ];

  return (
    <nav className="navbar-pro">
      <div className="nav-left">
        <span className="nav-logo-icon">🏪</span>
        <span className="nav-logo-text">SellerHub</span>
      </div>

      <ul className="nav-links">
        {navItems.map(item => (
          <li key={item.id}
            className={`nav-link-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => setActivePage(item.id)}>
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <div className="nav-notif" title="Notifications">
          🔔 <span className="notif-badge">3</span>
        </div>
        <div className="nav-avatar" title="Admin User">A</div>
        <button className="nav-logout" onClick={onLogout} title="Logout">⏻</button>
      </div>

      <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>

      {menuOpen && (
        <div className="nav-mobile-menu">
          {navItems.map(item => (
            <div key={item.id} className={`mobile-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => { setActivePage(item.id); setMenuOpen(false); }}>
              {item.icon} {item.label}
            </div>
          ))}
          <div className="mobile-link" onClick={onLogout}>⏻ Logout</div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
