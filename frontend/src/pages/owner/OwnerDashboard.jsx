import { useEffect, useState } from 'react';
import api from '../../services/api';
import StarRating from '../../components/StarRating';
import SortableTable from '../../components/SortableTable';
import './OwnerDashboard.css';

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sort, setSort] = useState({ field: 'rated_at', order: 'desc' });

  useEffect(() => {
    api.get('/owner/dashboard')
      .then(res => setData(res.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="owner-loading">Loading dashboard…</div>;
  if (error) return <div className="owner-loading error">{error}</div>;

  const sortedRaters = [...(data?.raters || [])].sort((a, b) => {
    const valA = a[sort.field] ?? '';
    const valB = b[sort.field] ?? '';
    const cmp = String(valA).localeCompare(String(valB));
    return sort.order === 'asc' ? cmp : -cmp;
  });

  const handleSort = (field, order) => setSort({ field, order });

  const columns = [
    { key: 'name', label: 'User Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    {
      key: 'rating', label: 'Rating', sortable: true,
      render: (val) => <StarRating value={val} readOnly size="sm" />,
    },
    {
      key: 'rated_at', label: 'Rated On', sortable: true,
      render: (val) => new Date(val).toLocaleDateString(),
    },
  ];

  return (
    <div className="owner-page">
      <div className="owner-header">
        <h1>Store Owner Dashboard</h1>
        <p>Monitor your store's performance and customer ratings</p>
      </div>

      {data?.store && (
        <div className="store-overview">
          <div className="overview-left">
            <div className="store-badge">🏪</div>
            <div>
              <h2 className="store-title">{data.store.name}</h2>
              <p className="store-addr">📍 {data.store.address || 'Address not set'}</p>
              <p className="store-email">✉️ {data.store.email}</p>
            </div>
          </div>
          <div className="overview-right">
            <div className="avg-rating-display">
              <StarRating value={parseFloat(data.store.avg_rating)} readOnly size="lg" />
              <div className="avg-number">{data.store.avg_rating}</div>
              <div className="total-count">{data.store.total_ratings} rating{data.store.total_ratings !== 1 ? 's' : ''}</div>
            </div>
          </div>
        </div>
      )}

      <div className="raters-section">
        <div className="raters-header">
          <h3>Customer Ratings</h3>
          <span className="raters-count">{sortedRaters.length} customer{sortedRaters.length !== 1 ? 's' : ''}</span>
        </div>
        <SortableTable
          columns={columns}
          data={sortedRaters}
          sortField={sort.field}
          sortOrder={sort.order}
          onSort={handleSort}
          emptyMessage="No ratings yet. Share your store to get your first review!"
        />
      </div>
    </div>
  );
};

export default OwnerDashboard;
