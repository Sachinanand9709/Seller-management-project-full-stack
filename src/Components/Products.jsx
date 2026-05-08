import React, { useState } from 'react';
import './Products.css';

const PRODUCTS = [
  { id: 1, name: 'Laptop Pro X200', seller: 'Tech World', category: 'Electronics', price: 85000, stock: 12, rating: 4.8, reviews: 128 },
  { id: 2, name: 'Summer Dress Collection', seller: 'Fashion Hub', category: 'Clothing', price: 1499, stock: 80, rating: 4.5, reviews: 64 },
  { id: 3, name: 'Kashmiri Saffron 10g', seller: 'SpiceBox', category: 'Food', price: 650, stock: 200, rating: 4.9, reviews: 214 },
  { id: 4, name: 'Clean Code (Book)', seller: 'BookNest', category: 'Books', price: 499, stock: 55, rating: 4.7, reviews: 98 },
  { id: 5, name: 'Wireless Earbuds Pro', seller: 'Gadget Zone', category: 'Electronics', price: 2999, stock: 30, rating: 4.1, reviews: 45 },
  { id: 6, name: 'HEPA Air Purifier', seller: 'Home Essentials', category: 'Home', price: 8500, stock: 8, rating: 4.4, reviews: 57 },
];

function Products() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [reviewSeller, setReviewSeller] = useState(null);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submittedReviews, setSubmittedReviews] = useState({});

  const cats = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filtered = PRODUCTS
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.seller.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category === 'All' || p.category === category);

  const submitReview = (product) => {
    setSubmittedReviews(prev => ({ ...prev, [product.id]: review }));
    setReviewSeller(null);
    setReview({ rating: 5, comment: '' });
  };

  return (
    <div className="products-page">
      <div className="prod-header">
        <h1 className="prod-title">📦 Products</h1>
        <p className="prod-sub">{filtered.length} products listed</p>
      </div>

      <div className="prod-filters">
        <div className="prod-search-wrap">
          <span>🔍</span>
          <input className="prod-search" placeholder="Search products or sellers..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-pills">
          {cats.map(c => <button key={c} className={`pill ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
      </div>

      <div className="products-grid">
        {filtered.map(p => (
          <div className="product-card" key={p.id}>
            <div className="prod-emoji-bg">{p.category === 'Electronics' ? '💻' : p.category === 'Clothing' ? '👗' : p.category === 'Food' ? '🌿' : p.category === 'Books' ? '📚' : p.category === 'Home' ? '🏠' : '📦'}</div>
            <div className="prod-cat-tag">{p.category}</div>
            <h3 className="prod-name">{p.name}</h3>
            <div className="prod-seller">by {p.seller}</div>
            <div className="prod-stars">
              {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= Math.round(p.rating) ? '#fbbf24' : 'rgba(255,255,255,0.12)', fontSize: 13 }}>★</span>)}
              <span className="prod-rating-num">{p.rating} ({p.reviews})</span>
            </div>
            <div className="prod-footer">
              <div className="prod-price">₹{p.price.toLocaleString('en-IN')}</div>
              <div className={`prod-stock ${p.stock < 15 ? 'low' : ''}`}>{p.stock < 15 ? `⚠️ Only ${p.stock} left` : `✓ ${p.stock} in stock`}</div>
            </div>
            {submittedReviews[p.id] ? (
              <div className="review-done">✅ Your review: {submittedReviews[p.id].rating}★ — "{submittedReviews[p.id].comment.substring(0,40)}..."</div>
            ) : (
              <button className="btn-rev-product" onClick={() => setReviewSeller(p)}>✏️ Review this Product</button>
            )}
          </div>
        ))}
      </div>

      {reviewSeller && (
        <div className="modal-overlay" onClick={() => setReviewSeller(null)}>
          <div className="review-modal" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title">✏️ Review: {reviewSeller.name}</h3>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: '0 0 16px' }}>Sold by {reviewSeller.seller}</p>
            <div className="star-picker">
              {[1,2,3,4,5].map(n => (
                <span key={n} className={`star-pick ${n <= review.rating ? 'lit' : ''}`} onClick={() => setReview(r => ({ ...r, rating: n }))}>★</span>
              ))}
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginLeft: 8 }}>{review.rating}/5</span>
            </div>
            <textarea className="review-textarea" rows={4} placeholder="How was your experience with this product?"
              value={review.comment} onChange={e => setReview(r => ({ ...r, comment: e.target.value }))} />
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setReviewSeller(null)}>Cancel</button>
              <button className="btn-submit" onClick={() => submitReview(reviewSeller)} disabled={!review.comment.trim()}>Submit Review</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
