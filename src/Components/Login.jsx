import React, { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin(username, password);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="login-root">
      <div className="blob blob1" />
      <div className="blob blob2" />
      <div className="blob blob3" />
      <div className="login-card">
        <div className="login-logo">
          <span className="logo-icon">🏪</span>
          <span className="logo-text">SellerHub</span>
        </div>
        <h2 className="login-title">Welcome back</h2>
        <p className="login-sub">Sign in to your seller dashboard</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input type="text" placeholder="Username" value={username}
              onChange={(e) => setUsername(e.target.value)} required autoComplete="username" />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input type={showPass ? 'text' : 'password'} placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
            <button type="button" className="toggle-pass" onClick={() => setShowPass(!showPass)}>
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
          <div className="login-options">
            <label className="remember-me"><input type="checkbox" /> Remember me</label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>
          <button type="submit" className={`login-btn ${loading ? 'loading' : ''}`} disabled={loading}>
            {loading ? <span className="spinner" /> : 'Sign In →'}
          </button>
        </form>
        <p className="login-footer">New seller? <a href="#">Create account →</a></p>
      </div>
    </div>
  );
}

export default Login;
