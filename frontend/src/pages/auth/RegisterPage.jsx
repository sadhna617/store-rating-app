import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../services/api';
import FormInput from '../../components/FormInput';
import './AuthLayout.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    else if (form.name.length < 20 || form.name.length > 60) errs.name = 'Name must be 20–60 characters';
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email format';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8 || form.password.length > 16) errs.password = 'Password must be 8–16 characters';
    else if (!/[A-Z]/.test(form.password)) errs.password = 'Must contain at least one uppercase letter';
    else if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.password)) errs.password = 'Must contain at least one special character';
    if (form.address && form.address.length > 400) errs.address = 'Address max 400 characters';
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
      await api.post('/auth/register', form);
      toast.success('Account created! Please log in.');
      navigate('/login');
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        const fieldErrors = {};
        data.errors.forEach(e => { fieldErrors[e.field] = e.message; });
        setErrors(fieldErrors);
      } else {
        setApiError(data?.message || 'Registration failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="icon">⭐</span>
          <h1>Create Account</h1>
          <p>Join StoreRating today</p>
        </div>
        {apiError && <div className="api-error">{apiError}</div>}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <FormInput
            label="Full Name"
            placeholder="Enter your full name (20–60 characters)"
            value={form.name}
            onChange={set('name')}
            error={errors.name}
            required
          />
          <FormInput
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={set('email')}
            error={errors.email}
            required
          />
          <FormInput
            label="Password"
            type="password"
            placeholder="8–16 chars, uppercase + special character"
            value={form.password}
            onChange={set('password')}
            error={errors.password}
            required
          />
          <FormInput
            label="Address"
            type="textarea"
            placeholder="Enter your address (optional, max 400 characters)"
            value={form.address}
            onChange={set('address')}
            error={errors.address}
          />
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
        <div className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
