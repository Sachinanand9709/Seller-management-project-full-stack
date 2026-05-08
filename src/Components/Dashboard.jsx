import React from 'react';
import './Dashboard.css';

const stats = [
  { label: 'Total Sellers', value: '1,284', icon: '🏪', change: '+12%', positive: true },
  { label: 'Avg Rating', value: '4.3 ★', icon: '⭐', change: '+0.2', positive: true },
  { label: 'Total Reviews', value: '8,492', icon: '💬', change: '+340', positive: true },
  { label: 'Active Products', value: '3,671', icon: '📦', change: '-2%', positive: false },
];

const recentActivity = [
  { msg: 'New seller "Tech World" registered', time: '2 min ago', icon: '🆕' },
  { msg: 'Review added for "Gadget Store" — ★★★★★', time: '8 min ago', icon: '⭐' },
  { msg: 'Seller "Fashion Hub" updated profile', time: '22 min ago', icon: '✏️' },
  { msg: 'Product "Laptop X200" flagged for review', time: '1 hr ago', icon: '🚩' },
  { msg: 'Monthly report generated', time: '3 hrs ago', icon: '📄' },
];

const topSellers = [
  { name: 'Tech World', rating: 4.9, reviews: 342, category: 'Electronics' },
  { name: 'Fashion Hub', rating: 4.7, reviews: 218, category: 'Clothing' },
  { name: 'Home Essentials', rating: 4.6, reviews: 195, category: 'Home' },
  { name: 'BookNest', rating: 4.5, reviews: 167, category: 'Books' },
];

function StarBar({ rating }) {
  return (
    <div className="star-bar">
      <div className="star-fill" style={{ width: `${(rating / 5) * 100}%` }} />
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Good morning, Admin 👋</h1>
          <p className="dash-sub">Here's what's happening on your platform today.</p>
        </div>
        <div className="dash-date">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
      </div>

      <div className="stat-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-info">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
            <div className={`stat-change ${s.positive ? 'pos' : 'neg'}`}>{s.change}</div>
          </div>
        ))}
      </div>

      <div className="dash-grid-2">
        <div className="dash-card">
          <h3 className="card-title">🏆 Top Rated Sellers</h3>
          <table className="top-sellers-table">
            <thead><tr><th>Seller</th><th>Category</th><th>Rating</th><th>Reviews</th></tr></thead>
            <tbody>
              {topSellers.map((s, i) => (
                <tr key={i}>
                  <td><span className="rank-badge">#{i + 1}</span> {s.name}</td>
                  <td><span className="cat-tag">{s.category}</span></td>
                  <td><span className="rating-star">★ {s.rating}</span> <StarBar rating={s.rating} /></td>
                  <td className="review-count">{s.reviews}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="dash-card">
          <h3 className="card-title">🕐 Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.map((a, i) => (
              <div className="activity-item" key={i}>
                <div className="act-icon">{a.icon}</div>
                <div className="act-body">
                  <p className="act-msg">{a.msg}</p>
                  <span className="act-time">{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
