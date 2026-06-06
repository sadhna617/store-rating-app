import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import StarRating from '../../components/StarRating';
import './Admin.css';

const AdminUserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/admin/users/${id}`)
      .then(res => setUser(res.data))
      .catch(() => setError('User not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="admin-loading">Loading…</div>;
  if (error) return <div className="admin-loading" style={{ color: 'var(--danger)' }}>{error}</div>;

  const roleLabel = { admin: 'Administrator', user: 'Normal User', store_owner: 'Store Owner' };

  return (
    <div className="admin-page">
      <Link to="/admin/users" className="back-link">← Back to Users</Link>

      <div className="detail-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--primary)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.75rem', fontWeight: 700, flexShrink: 0
          }}>
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{user.name}</h2>
            <span className={`badge badge-${user.role === 'store_owner' ? 'owner' : user.role}`}>
              {roleLabel[user.role]}
            </span>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <label>Email</label>
            <span>{user.email}</span>
          </div>
          <div className="detail-item">
            <label>Address</label>
            <span>{user.address || '—'}</span>
          </div>
          <div className="detail-item">
            <label>Joined</label>
            <span>{new Date(user.created_at).toLocaleDateString()}</span>
          </div>
          <div className="detail-item">
            <label>Role</label>
            <span>{roleLabel[user.role]}</span>
          </div>
        </div>

        {user.role === 'store_owner' && user.store_name && (
          <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>🏪 Owned Store</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Store Name</label>
                <span>{user.store_name}</span>
              </div>
              <div className="detail-item">
                <label>Store Address</label>
                <span>{user.store_address || '—'}</span>
              </div>
              <div className="detail-item">
                <label>Average Rating</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <StarRating value={parseFloat(user.store_avg_rating)} readOnly size="sm" />
                  <span style={{ fontWeight: 600 }}>({user.total_ratings} ratings)</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUserDetail;
