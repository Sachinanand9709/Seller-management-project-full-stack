import React, { useState, useEffect } from 'react';
import './SellerList.css';

const MOCK_SELLERS = [
  { id: 1, name: 'Tech World', category: 'Electronics', rating: 4.9, review: 'Excellent service and fast delivery!', reviews: 342, location: 'Delhi', status: 'active' },
  { id: 2, name: 'Fashion Hub', category: 'Clothing', rating: 4.7, review: 'Great quality products with nice packaging.', reviews: 218, location: 'Mumbai', status: 'active' },
  { id: 3, name: 'Home Essentials', category: 'Home', rating: 4.6, review: 'Reliable seller with good customer support.', reviews: 195, location: 'Bangalore', status: 'active' },
  { id: 4, name: 'BookNest', category: 'Books', rating: 4.5, review: 'Wide variety and books are well-packaged.', reviews: 167, location: 'Pune', status: 'active' },
  { id: 5, name: 'Gadget Zone', category: 'Electronics', rating: 4.2, review: 'Good products but delivery takes time.', reviews: 134, location: 'Hyderabad', status: 'inactive' },
  { id: 6, name: 'SpiceBox', category: 'Food', rating: 4.8, review: 'Authentic spices, amazing quality!', reviews: 289, location: 'Chennai', status: 'active' },
];

function Stars({ rating }) {
  return (
    <div className="stars-row">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? '#fbbf24' : 'rgba(255,255,255,0.15)', fontSize: 14 }}>★</span>
      ))}
      <span className="rating-num">{rating}</span>
    </div>
  );
}

function SellerList() {
  const [sellers, setSellers] = useState(MOCK_SELLERS);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [selected, setSelected] = useState(null);
  const [reviewModal, setReviewModal] = useState(null);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8082/api/sellers')
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data && data.length) setSellers(data); })
      .catch(() => {});
  }, []);

  const categories = ['All', ...new Set(MOCK_SELLERS.map(s => s.category))];

  const filtered = sellers
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.category?.toLowerCase().includes(search.toLowerCase()))
    .filter(s => category === 'All' || s.category === category)
    .sort((a, b) => sortBy === 'rating' ? b.rating - a.rating : sortBy === 'reviews' ? b.reviews - a.reviews : a.name.localeCompare(b.name));

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const submitReview = () => {
    if (!newReview.comment.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSellers(prev => prev.map(s => s.id === reviewModal.id
        ? { ...s, rating: ((s.rating * s.reviews + newReview.rating) / (s.reviews + 1)).toFixed(1) * 1, reviews: s.reviews + 1, review: newReview.comment }
        : s
      ));
      setReviewModal(null);
      setNewReview({ rating: 5, comment: '' });
      setSubmitting(false);
      showToast('Review submitted successfully!');
    }, 800);
  };

  return (
    <div className="sellers-page">
      {toast && <div className={`toast toast-${toast.type}`}>{toast.msg}</div>}

      <div className="sellers-header">
        <div>
          <h1 className="sellers-title">🏪 Seller Directory</h1>
          <p className="sellers-sub">{filtered.length} sellers found</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Search sellers, categories..." value={search}
            onChange={e => setSearch(e.target.value)} />
          {search && <button className="search-clear" onClick={() => setSearch('')}>✕</button>}
        </div>
        <div className="filter-pills">
          {categories.map(c => (
            <button key={c} className={`pill ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="rating">Sort: Rating</option>
          <option value="reviews">Sort: Reviews</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">😕 No sellers found. Try a different search.</div>
      ) : (
        <div className="sellers-grid">
          {filtered.map(seller => (
            <div className={`seller-card ${selected?.id === seller.id ? 'expanded' : ''}`} key={seller.id}>
              <div className="seller-card-top">
                <div className="seller-avatar">{seller.name[0]}</div>
                <div className="seller-info">
                  <div className="seller-name">{seller.name}</div>
                  <div className="seller-meta">
                    <span className="cat-badge">{seller.category}</span>
                    <span className={`status-dot ${seller.status}`}>{seller.status}</span>
                  </div>
                </div>
                <div className="seller-rating-box">
                  <Stars rating={seller.rating} />
                  <div className="rev-count">{seller.reviews} reviews</div>
                </div>
              </div>

              <p className="seller-review-text">"{seller.review}"</p>

              <div className="seller-actions">
                <button className="btn-ghost" onClick={() => setSelected(selected?.id === seller.id ? null : seller)}>
                  {selected?.id === seller.id ? '▲ Less' : '▼ Details'}
                </button>
                <button className="btn-review" onClick={() => setReviewModal(seller)}>✏️ Add Review</button>
              </div>

              {selected?.id === seller.id && (
                <div className="seller-details">
                  <div className="detail-row"><span>📍 Location</span><span>{seller.location}</span></div>
                  <div className="detail-row"><span>📂 Category</span><span>{seller.category}</span></div>
                  <div className="detail-row"><span>⭐ Rating</span><span>{seller.rating} / 5.0</span></div>
                  <div className="detail-row"><span>💬 Total Reviews</span><span>{seller.reviews}</span></div>
                  <div className="rating-breakdown">
                    {[5,4,3,2,1].map(n => (
                      <div className="rb-row" key={n}>
                        <span>{n}★</span>
                        <div className="rb-bar"><div className="rb-fill" style={{ width: `${Math.max(10, 100 - (5 - n) * 18)}%`, opacity: 1 - (5 - n) * 0.15 }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {reviewModal && (
        <div className="modal-overlay" onClick={() => setReviewModal(null)}>
          <div className="review-modal" onClick={e => e.stopPropagation()}>
            <h3 className="modal-title">✏️ Review for {reviewModal.name}</h3>
            <div className="star-picker">
              {[1,2,3,4,5].map(n => (
                <span key={n} className={`star-pick ${n <= newReview.rating ? 'lit' : ''}`}
                  onClick={() => setNewReview(r => ({ ...r, rating: n }))}>★</span>
              ))}
              <span className="star-label">{newReview.rating}/5</span>
            </div>
            <textarea className="review-textarea" rows={4}
              placeholder="Share your experience with this seller..."
              value={newReview.comment}
              onChange={e => setNewReview(r => ({ ...r, comment: e.target.value }))} />
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setReviewModal(null)}>Cancel</button>
              <button className="btn-submit" onClick={submitReview} disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SellerList;
