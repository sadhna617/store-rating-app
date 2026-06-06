import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../services/api';
import FormInput from '../../components/FormInput';
import './Admin.css';

const AdminAddStore = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [owners, setOwners] = useState([]);

  useEffect(() => {
    // Fetch store owners for the dropdown
    api.get('/admin/users', { params: { role: 'store_owner' } })
      .then(res => setOwners(res.data))
      .catch(() => {});
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Store name is required';
    else if (form.name.length < 20 || form.name.length > 60) errs.name = 'Name must be 20–60 characters';
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email format';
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
      const payload = { ...form, owner_id: form.owner_id ? parseInt(form.owner_id) : null };
      await api.post('/admin/stores', payload);
      toast.success('Store created successfully!');
      navigate('/admin/stores');
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        const fieldErrors = {};
        data.errors.forEach(e => { fieldErrors[e.field] = e.message; });
        setErrors(fieldErrors);
      } else {
        toast.error(data?.message || 'Failed to create store.');
      }
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="admin-page">
      <Link to="/admin/stores" className="back-link">← Back to Stores</Link>
      <div className="form-card">
        <h2>Add New Store</h2>
        <p>Register a new store and optionally assign it to a store owner.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FormInput label="Store Name" placeholder="20–60 characters" value={form.name} onChange={set('name')} error={errors.name} required />
            <FormInput label="Store Email" type="email" placeholder="store@example.com" value={form.email} onChange={set('email')} error={errors.email} required />
            <FormInput label="Address" type="textarea" placeholder="Optional, max 400 characters" value={form.address} onChange={set('address')} error={errors.address} />
            <div className="form-group">
              <label className="form-label">Owner (Optional)</label>
              <select className="form-control" value={form.owner_id} onChange={set('owner_id')}>
                <option value="">— No Owner —</option>
                {owners.map(o => (
                  <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
                ))}
              </select>
              {owners.length === 0 && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  No store owner accounts found. Create a store_owner user first.
                </p>
              )}
            </div>
          </div>
          <div className="form-submit-row" style={{ marginTop: '1.5rem' }}>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating…' : '✓ Create Store'}
            </button>
            <Link to="/admin/stores" className="btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAddStore;
