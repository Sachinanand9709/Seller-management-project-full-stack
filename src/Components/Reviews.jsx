import React, { useState } from 'react';
import './Reviews.css';

const ALL_REVIEWS = [
  { id: 1, seller: 'Tech World', product: 'Laptop Pro X200', reviewer: 'Arjun S.', rating: 5, date: '2025-05-01', comment: 'Incredible product! Delivery was super fast and packaging was perfect. Will definitely buy again.', helpful: 24 },
  { id: 2, seller: 'Fashion Hub', product: 'Summer Dress', reviewer: 'Priya K.', rating: 4, date: '2025-04-28', comment: 'Great quality fabric, fits perfectly. Could be a bit more variety in colors but overall satisfied.', helpful: 18 },
  { id: 3, seller: 'SpiceBox', product: 'Kashmiri Saffron', reviewer: 'Ravi M.', rating: 5, date: '2025-04-25', comment: 'Authentic aroma and flavor. Best saffron I have bought online. Excellent seller!', helpful: 31 },
  { id: 4, seller: 'BookNest', product: 'Clean Code - Book', reviewer: 'Neha T.', rating: 5, date: '2025-04-22', comment: 'Book arrived in mint condition. Great seller, responsive communication. 5 stars!', helpful: 15 },
  { id: 5, seller: 'Gadget Zone', product: 'Wireless Earbuds', reviewer: 'Kiran B.', rating: 3, date: '2025-04-18', comment: 'Product is okay, but shipping took almost 2 weeks. Seller should improve delivery speed.', helpful: 7 },
  { id: 6, seller: 'Home Essentials', product: 'Air Purifier', reviewer: 'Sneha P.', rating: 4, date: '2025-04-15', comment: 'Works really well for our home. Good value for money. Minor issue with manual being unclear.', helpful: 11 },
];

function StarRating({ rating }) {
  return (
    <div className="star-row">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= rating ? '#fbbf24' : 'rgba(255,255,255,0.12)', fontSize: 14 }}>★</span>
      ))}
    </div>
  );
}

function Reviews() {
  const [filterRating, setFilterRating] = useState(0);
  const [filterSeller, setFilterSeller] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [helpful, setHelpful] = useState({});

  const sellers = ['All', ...new Set(ALL_REVIEWS.map(r => r.seller))];

  const filtered = ALL_REVIEWS
    .filter(r => filterRating === 0 || r.rating === filterRating)
    .filter(r => filterSeller === 'All' || r.seller === filterSeller)
    .sort((a, b) => sortBy === 'date' ? new Date(b.date) - new Date(a.date)
      : sortBy === 'rating' ? b.rating - a.rating
      : (b.helpful + (helpful[b.id] || 0)) - (a.helpful + (helpful[a.id] || 0)));

  const avgRating = (ALL_REVIEWS.reduce((s, r) => s + r.rating, 0) / ALL_REVIEWS.length).toFixed(1);

  const markHelpful = (id) => setHelpful(h => ({ ...h, [id]: (h[id] || 0) + 1 }));

  return (
    <div className="reviews-page">
      <div className="rev-header">
        <div>
          <h1 className="rev-title">⭐ Reviews Center</h1>
          <p className="rev-sub">All product & seller reviews in one place</p>
        </div>
        <div className="rev-summary">
          <div className="avg-score">{avgRating}</div>
          <div>
            <StarRating rating={Math.round(avgRating)} />
            <div className="avg-label">{ALL_REVIEWS.length} total reviews</div>
          </div>
        </div>
      </div>

      <div className="rev-dist">
        {[5,4,3,2,1].map(n => {
          const count = ALL_REVIEWS.filter(r => r.rating === n).length;
          const pct = (count / ALL_REVIEWS.length) * 100;
          return (
            <div className="dist-row" key={n} onClick={() => setFilterRating(filterRating === n ? 0 : n)}>
              <span className="dist-star">{n}★</span>
              <div className="dist-bar"><div className="dist-fill" style={{ width: `${pct}%` }} /></div>
              <span className="dist-count">{count}</span>
            </div>
          );
        })}
      </div>

      <div className="rev-filters">
        <select className="rev-select" value={filterSeller} onChange={e => setFilterSeller(e.target.value)}>
          {sellers.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className="rev-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date">Sort: Newest</option>
          <option value="rating">Sort: Highest Rating</option>
          <option value="helpful">Sort: Most Helpful</option>
        </select>
        {filterRating > 0 && (
          <button className="clear-filter" onClick={() => setFilterRating(0)}>✕ {filterRating}★ filter</button>
        )}
      </div>

      <div className="reviews-list">
        {filtered.map(r => (
          <div className="review-card" key={r.id}>
            <div className="rev-top">
              <div className="rev-avatar">{r.reviewer[0]}</div>
              <div className="rev-meta">
                <div className="rev-reviewer">{r.reviewer}</div>
                <div className="rev-product">on <strong>{r.product}</strong> from <span className="rev-seller">{r.seller}</span></div>
              </div>
              <div className="rev-right">
                <StarRating rating={r.rating} />
                <div className="rev-date">{new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
              </div>
            </div>
            <p className="rev-comment">"{r.comment}"</p>
            <button className="helpful-btn" onClick={() => markHelpful(r.id)}>
              👍 Helpful · {r.helpful + (helpful[r.id] || 0)}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;
