import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import Login from './Components/Login';
import Navbar from './Components/Navbar';
import Dashboard from './Components/Dashboard';
import SellerList from './Components/SellerList';
import Reviews from './Components/Reviews';
import Analytics from './Components/Analytics';
import Products from './Components/Products';
import Footer from './Components/Footer';
import Chatbot from './Components/Chatbot';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  const handleLogin = (username, password) => {
    // Try real API first, fallback to demo login
    axios.post('http://localhost:8082/api/auth/login', { username, password })
      .then(() => setIsLoggedIn(true))
      .catch(() => {
        // Demo mode: accept any credentials
        if (username && password) setIsLoggedIn(true);
        else alert('Please enter username and password');
      });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage('dashboard');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'sellers': return <SellerList />;
      case 'reviews': return <Reviews />;
      case 'analytics': return <Analytics />;
      case 'products': return <Products />;
      default: return <Dashboard />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a14' }}>
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <Navbar activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout} />
          {renderPage()}
          <Footer />
          <Chatbot />
        </>
      )}
    </div>
  );
}

export default App;
