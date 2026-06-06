import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import StarRating from '../../components/StarRating';
import './UserStores.css';

const STAR_LABELS = { 1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent' };

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [applied, setApplied] = useState({});
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });
  const [ratingModal, setRatingModal] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchStores = (f = applied, s = sort) => {
    setLoading(true);
    api.get('/stores', { params: { ...f, sort: s.field, order: s.order } })
      .then(res => setStores(res.data))
      .catch(() => setStores([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStores(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setApplied(filters);
    fetchStores(filters, sort);
  };

  const handleClear = () => {
    const empty = { name: '', address: '' };
    setFilters(empty);
    setApplied(empty);
    fetchStores(empty, sort);
  };

  const handleSort = (field) => {
    const newOrder = sort.field === field && sort.order === 'asc' ? 'desc' : 'asc';
    const newSort = { field, order: newOrder };
    setSort(newSort);
    fetchStores(applied, newSort);
  };

  const openRatingModal = (store) => {
    setRatingModal({ store, tempRating: store.user_rating || 0 });
  };

  const closeModal = () => setRatingModal(null);

  const submitRating = async () => {
    if (!ratingModal.tempRating) {
      toast.error('Please click a star to select your rating');
      return;
    }
    setSubmitting(true);
    try {
      await api.post(`/stores/${ratingModal.store.id}/rate`, { rating: ratingModal.tempRating });
      toast.success(ratingModal.store.user_rating ? '✅ Rating updated!' : '✅ Rating submitted!');
      closeModal();
      fetchStores(applied, sort);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit rating.');
    } finally {
      setSubmitting(false);
    }
  };

  const getSortIcon = (field) => {
    if (sort.field !== field) return ' ↕';
    return sort.order === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <div className="user-page">
      <div className="user-header">
        <div>
          <h1>🏪 Browse Stores</h1>
          <p>Search stores and submit your ratings</p>
        </div>
        <div className="user-header-hint">
          💡 Click <strong>"Rate Store"</strong> on any card to give your rating
        </div>
      </div>

      {/* Search bar */}
      <form className="user-filter-bar" onSubmit={handleSearch}>
        <input
          placeholder="🔍 Search by store name…"
          value={filters.name}
          onChange={e => setFilters(p => ({ ...p, name: e.target.value }))}
        />
        <input
          placeholder="📍 Search by address…"
          value={filters.address}
          onChange={e => setFilters(p => ({ ...p, address: e.target.value }))}
        />
        <button type="submit" className="filter-btn">Search</button>
        <button type="button" className="clear-btn" onClick={handleClear}>Clear</button>
      </form>

      {/* Sort chips */}
      <div className="sort-bar">
        <span>Sort by:</span>
        {['name', 'address', 'avg_rating'].map(f => (
          <button
            key={f}
            className={`sort-chip ${sort.field === f ? 'active' : ''}`}
            onClick={() => handleSort(f)}
          >
            {f === 'avg_rating' ? 'Rating' : f.charAt(0).toUpperCase() + f.slice(1)}
            {getSortIcon(f)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="user-loading">Loading stores…</div>
      ) : stores.length === 0 ? (
        <div className="user-loading">No stores found. Try a different search.</div>
      ) : (
        <div className="store-grid">
          {stores.map(store => (
            <div key={store.id} className="store-card">
              {/* Header */}
              <div className="store-card-header">
                <div className="store-icon">🏪</div>
                <div className="store-info">
                  <h3 className="store-name">{store.name}</h3>
                  <p className="store-address">📍 {store.address || 'Address not provided'}</p>
                </div>
              </div>

              {/* Ratings info */}
              <div className="store-rating-section">
                <div className="rating-row">
                  <span className="rating-label">Overall Rating</span>
                  <div className="rating-value-group">
                    <StarRating value={parseFloat(store.avg_rating)} readOnly size="sm" />
                    <span className="rating-count">({store.total_ratings} {store.total_ratings === 1 ? 'review' : 'reviews'})</span>
                  </div>
                </div>

                <div className="rating-row">
                  <span className="rating-label">Your Rating</span>
                  <div className="rating-value-group">
                    {store.user_rating ? (
                      <>
                        <StarRating value={Number(store.user_rating)} readOnly size="sm" />
                        <span className="your-rating-label">{STAR_LABELS[store.user_rating]}</span>
                      </>
                    ) : (
                      <span className="no-rating">Not rated yet</span>
                    )}
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                className={`rate-btn ${store.user_rating ? 'rate-btn--modify' : 'rate-btn--new'}`}
                onClick={() => openRatingModal(store)}
              >
                {store.user_rating ? '✏️ Modify Your Rating' : '⭐ Rate This Store'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ── Rating Modal ── */}
      {ratingModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close">✕</button>

            <div className="modal-store-icon">🏪</div>
            <h3 className="modal-title">{ratingModal.store.name}</h3>
            <p className="modal-subtitle">
              {ratingModal.store.user_rating
                ? `You previously rated this store ${ratingModal.store.user_rating} star${ratingModal.store.user_rating !== 1 ? 's' : ''}. Update below.`
                : 'How would you rate your experience with this store?'}
            </p>

            {/* Big interactive stars */}
            <div className="modal-stars">
              <StarRating
                value={ratingModal.tempRating}
                onChange={(val) => setRatingModal(p => ({ ...p, tempRating: val }))}
                size="lg"
              />
            </div>

            {/* Label */}
            <div className="modal-star-label">
              {ratingModal.tempRating > 0
                ? <span className="label-selected">{ratingModal.tempRating} ★ — {STAR_LABELS[ratingModal.tempRating]}</span>
                : <span className="label-hint">👆 Click a star to rate</span>
              }
            </div>

            {/* Number buttons as alternative */}
            <div className="modal-number-btns">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  className={`num-btn ${ratingModal.tempRating === n ? 'num-btn--active' : ''}`}
                  onClick={() => setRatingModal(p => ({ ...p, tempRating: n }))}
                >
                  {n}
                </button>
              ))}
            </div>

            <div className="modal-actions">
              <button
                className="modal-submit"
                onClick={submitRating}
                disabled={submitting || !ratingModal.tempRating}
              >
                {submitting
                  ? 'Submitting…'
                  : ratingModal.store.user_rating
                    ? 'Update Rating'
                    : 'Submit Rating'}
              </button>
              <button className="modal-cancel" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserStores;
