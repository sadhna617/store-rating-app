import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../services/api';
import FormInput from '../../components/FormInput';
import './Admin.css';

const AdminAddUser = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [errors, setErrors] = useState({});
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
    if (!form.role) errs.role = 'Role is required';
    if (form.address && form.address.length > 400) errs.address = 'Max 400 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await api.post('/admin/users', form);
      toast.success('User created successfully!');
      navigate('/admin/users');
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        const fieldErrors = {};
        data.errors.forEach(e => { fieldErrors[e.field] = e.message; });
        setErrors(fieldErrors);
      } else {
        toast.error(data?.message || 'Failed to create user.');
      }
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="admin-page">
      <Link to="/admin/users" className="back-link">← Back to Users</Link>
      <div className="form-card">
        <h2>Add New User</h2>
        <p>Create a new user account with role assignment.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FormInput label="Full Name" placeholder="20–60 characters" value={form.name} onChange={set('name')} error={errors.name} required />
            <FormInput label="Email Address" type="email" placeholder="user@example.com" value={form.email} onChange={set('email')} error={errors.email} required />
            <FormInput label="Password" type="password" placeholder="8–16 chars, uppercase + special" value={form.password} onChange={set('password')} error={errors.password} required />
            <div className="form-group">
              <label className="form-label">Role <span className="required">*</span></label>
              <select className={`form-control ${errors.role ? 'error' : ''}`} value={form.role} onChange={set('role')}>
                <option value="user">Normal User</option>
                <option value="store_owner">Store Owner</option>
                <option value="admin">Admin</option>
              </select>
              {errors.role && <p className="form-error">{errors.role}</p>}
            </div>
            <FormInput label="Address" type="textarea" placeholder="Optional, max 400 characters" value={form.address} onChange={set('address')} error={errors.address} />
          </div>
          <div className="form-submit-row" style={{ marginTop: '1.5rem' }}>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating…' : '✓ Create User'}
            </button>
            <Link to="/admin/users" className="btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAddUser;
