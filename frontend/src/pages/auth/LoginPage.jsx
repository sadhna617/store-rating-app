import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FormInput from '../../components/FormInput';
import './AuthLayout.css';

const LoginPage = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      const paths = { admin: '/admin', user: '/user', store_owner: '/owner' };
      navigate(paths[user.role] || '/login', { replace: true });
    }
  }, [user, navigate]);

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email format';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const userData = await login(form.email, form.password);
      const paths = { admin: '/admin', user: '/user', store_owner: '/owner' };
      navigate(paths[userData.role] || '/login');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="icon">⭐</span>
          <h1>StoreRating</h1>
          <p>Sign in to your account</p>
        </div>
        {apiError && <div className="api-error">{apiError}</div>}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormInput
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            error={errors.email}
            required
          />
          <FormInput
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
            error={errors.password}
            required
          />
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
        <div className="auth-link">
          Don't have an account? <Link to="/register">Sign up</Link>
        </div>
        <div className="default-creds">
          <strong>Default Admin Credentials:</strong>
          Email: admin@storerating.com<br />
          Password: Admin@123
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
