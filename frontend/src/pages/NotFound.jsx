import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NotFound = () => {
  const { user } = useAuth();
  const homeMap = { admin: '/admin', user: '/user', store_owner: '/owner' };
  const home = user ? homeMap[user.role] : '/login';

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)', flexDirection: 'column', gap: '1rem', textAlign: 'center', padding: '2rem'
    }}>
      <div style={{ fontSize: '5rem' }}>404</div>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Page Not Found</h1>
      <p style={{ color: 'var(--text-muted)' }}>The page you're looking for doesn't exist.</p>
      <Link to={home} style={{
        padding: '0.75rem 1.5rem', background: 'var(--primary)', color: '#fff',
        borderRadius: '8px', fontWeight: 600, marginTop: '0.5rem'
      }}>
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
