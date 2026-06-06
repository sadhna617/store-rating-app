import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

const navLinks = {
  admin: [
    { to: '/admin', label: 'Dashboard', icon: '📊' },
    { to: '/admin/users', label: 'Users', icon: '👥' },
    { to: '/admin/stores', label: 'Stores', icon: '🏪' },
    { to: '/admin/change-password', label: 'Change Password', icon: '🔒' },
  ],
  user: [
    { to: '/user', label: 'Stores', icon: '🏪' },
    { to: '/user/change-password', label: 'Change Password', icon: '🔒' },
  ],
  store_owner: [
    { to: '/owner', label: 'Dashboard', icon: '📊' },
    { to: '/owner/change-password', label: 'Change Password', icon: '🔒' },
  ],
};

const roleLabels = { admin: 'Administrator', user: 'User', store_owner: 'Store Owner' };

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = navLinks[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span className="brand">⭐ StoreRating</span>
          <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
        </div>
        <div className="user-info">
          <div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <div>
            <div className="user-name">{user?.name}</div>
            <div className="user-role">{roleLabels[user?.role]}</div>
          </div>
        </div>
        <nav className="nav">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <button className="logout-btn" onClick={handleLogout}>
          <span>🚪</span> Logout
        </button>
      </aside>

      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}

      <div className="main-wrapper">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setMenuOpen(true)}>☰</button>
          <span className="page-title">Store Rating App</span>
          <div className="topbar-user">
            <span>{user?.name}</span>
          </div>
        </header>
        <main className="content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
