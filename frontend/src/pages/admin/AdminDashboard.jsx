import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatCard from '../../components/StatCard';
import './Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="admin-loading">Loading dashboard…</div>;

  return (
    <div className="admin-page">
      <div className="page-header">
        <div>
          <h1 className="page-title-h">Admin Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's an overview of the platform.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Total Users"
          value={stats?.totalUsers ?? 0}
          icon="👥"
          color="primary"
          to="/admin/users"
        />
        <StatCard
          label="Total Stores"
          value={stats?.totalStores ?? 0}
          icon="🏪"
          color="success"
          to="/admin/stores"
        />
        <StatCard
          label="Total Ratings"
          value={stats?.totalRatings ?? 0}
          icon="⭐"
          color="warning"
          to="/admin/ratings"
        />
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-cards">
          <Link to="/admin/users/add" className="action-card">
            <span className="action-icon">➕</span>
            <span>Add New User</span>
          </Link>
          <Link to="/admin/stores/add" className="action-card">
            <span className="action-icon">🏪</span>
            <span>Add New Store</span>
          </Link>
          <Link to="/admin/users" className="action-card">
            <span className="action-icon">👥</span>
            <span>Manage Users</span>
          </Link>
          <Link to="/admin/stores" className="action-card">
            <span className="action-icon">📋</span>
            <span>Manage Stores</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
