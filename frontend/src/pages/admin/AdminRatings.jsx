import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import SortableTable from '../../components/SortableTable';
import StarRating from '../../components/StarRating';
import './Admin.css';

const AdminRatings = () => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState({ field: 'rated_at', order: 'desc' });

  const fetchRatings = (s = sort) => {
    setLoading(true);
    api.get('/admin/ratings', { params: { sort: s.field, order: s.order } })
      .then(res => setRatings(res.data))
      .catch(() => setRatings([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchRatings(); }, []);

  const handleSort = (field, order) => {
    const newSort = { field, order };
    setSort(newSort);
    fetchRatings(newSort);
  };

  // Summary stats
  const avg = ratings.length
    ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
    : '—';
  const dist = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: ratings.filter(r => r.rating === star).length,
  }));

  const columns = [
    {
      key: 'store_name', label: 'Store', sortable: true,
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{val}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.store_address}</div>
        </div>
      ),
    },
    {
      key: 'user_name', label: 'Rated By', sortable: true,
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 500 }}>{val}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{row.user_email}</div>
        </div>
      ),
    },
    {
      key: 'rating', label: 'Rating', sortable: true,
      render: (val) => <StarRating value={val} readOnly size="sm" />,
    },
    {
      key: 'rated_at', label: 'Date', sortable: true,
      render: (val) => (
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {new Date(val).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      ),
    },
  ];

  return (
    <div className="admin-page">
      <Link to="/admin" className="back-link">← Back to Dashboard</Link>

      <div className="page-header">
        <div>
          <h1 className="page-title-h">All Ratings</h1>
          <p className="page-subtitle">Every rating submitted across all stores</p>
        </div>
      </div>

      {/* Summary bar */}
      <div className="ratings-summary">
        <div className="summary-avg">
          <div className="summary-avg-number">{avg}</div>
          <StarRating value={parseFloat(avg) || 0} readOnly size="lg" />
          <div className="summary-avg-label">{ratings.length} total ratings</div>
        </div>
        <div className="summary-dist">
          {dist.map(({ star, count }) => {
            const pct = ratings.length ? Math.round((count / ratings.length) * 100) : 0;
            return (
              <div key={star} className="dist-row">
                <span className="dist-star">{star} ★</span>
                <div className="dist-bar-wrap">
                  <div className="dist-bar" style={{ width: `${pct}%` }} />
                </div>
                <span className="dist-count">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h3>Rating Details</h3>
          <span className="record-count">{ratings.length} record{ratings.length !== 1 ? 's' : ''}</span>
        </div>
        {loading ? (
          <div className="admin-loading">Loading…</div>
        ) : (
          <SortableTable
            columns={columns}
            data={ratings}
            sortField={sort.field}
            sortOrder={sort.order}
            onSort={handleSort}
            emptyMessage="No ratings found."
          />
        )}
      </div>
    </div>
  );
};

export default AdminRatings;
