import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminLogin() {
  const { login, settings } = useAdmin();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await login(email, password);
      navigate('/admin');
    } catch (loginError) {
      setError(loginError.message || 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <img src="/logo.jpeg" alt={settings.brandName} className="admin-login-logo" />
        </div>

        <div className="admin-login-badge">
          <ShieldCheck size={14} /> Control Panel
        </div>
        <h2>Welcome back</h2>
        <p className="admin-login-sub">Sign in with your administrator credentials to manage {settings.brandName}.</p>

        {error && <div className="admin-error" role="alert">{error}</div>}

        <form className="admin-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="admin-email"><Mail size={14} /> Email</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="admin-password"><Lock size={14} /> Password</label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn-gold"
            style={{ justifyContent: 'center', marginTop: 8, width: '100%' }}
            disabled={submitting}
          >
            {submitting ? 'Signing in...' : 'Sign In to C-Panel →'}
          </button>
        </form>

        <Link to="/" className="admin-login-back">
          <ArrowLeft size={14} /> Back to public site
        </Link>
      </div>
    </div>
  );
}
