import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api';
import FormInput from '../../components/FormInput';
import './ChangePassword.css';

const ChangePassword = () => {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.currentPassword) errs.currentPassword = 'Current password is required';
    if (!form.newPassword) errs.newPassword = 'New password is required';
    else if (form.newPassword.length < 8 || form.newPassword.length > 16) errs.newPassword = 'Password must be 8–16 characters';
    else if (!/[A-Z]/.test(form.newPassword)) errs.newPassword = 'Must contain at least one uppercase letter';
    else if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.newPassword)) errs.newPassword = 'Must contain at least one special character';
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your new password';
    else if (form.newPassword !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      toast.success('Password changed successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        const fieldErrors = {};
        data.errors.forEach(e => { fieldErrors[e.field] = e.message; });
        setErrors(fieldErrors);
      } else {
        toast.error(data?.message || 'Failed to change password.');
      }
    } finally {
      setLoading(false);
    }
  };

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div className="cp-page">
      <div className="cp-card">
        <h2 className="cp-title">🔒 Change Password</h2>
        <p className="cp-subtitle">Keep your account secure with a strong password</p>
        <form onSubmit={handleSubmit} noValidate className="cp-form">
          <FormInput
            label="Current Password"
            type="password"
            placeholder="Enter current password"
            value={form.currentPassword}
            onChange={set('currentPassword')}
            error={errors.currentPassword}
            required
          />
          <FormInput
            label="New Password"
            type="password"
            placeholder="8–16 chars, uppercase + special character"
            value={form.newPassword}
            onChange={set('newPassword')}
            error={errors.newPassword}
            required
          />
          <FormInput
            label="Confirm New Password"
            type="password"
            placeholder="Repeat new password"
            value={form.confirmPassword}
            onChange={set('confirmPassword')}
            error={errors.confirmPassword}
            required
          />
          <div className="cp-hint">
            <strong>Password requirements:</strong>
            <ul>
              <li>8–16 characters long</li>
              <li>At least one uppercase letter (A–Z)</li>
              <li>At least one special character (!@#$%^&amp;*...)</li>
            </ul>
          </div>
          <button type="submit" className="cp-btn" disabled={loading}>
            {loading ? 'Updating…' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
