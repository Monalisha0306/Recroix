import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/candidate');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
   <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: 380 }}>
        <h2 style={{ fontFamily: 'Georgia, serif', textAlign: 'center', marginBottom: 8, fontSize: 26 }}>Welcome back</h2>
        <p style={{ textAlign: 'center', color: '#9e7c5a', fontSize: 13, marginBottom: 24 }}>Sign in to your Recroix account</p>
        {error && <p style={{ color: '#a32d2d', fontSize: 13, marginBottom: 16, textAlign: 'center' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input name="email"    placeholder="Email address" value={form.email}    onChange={handleChange} type="email"    required />
          <input name="password" placeholder="Password"      value={form.password} onChange={handleChange} type="password" required />
          <button type="submit" className="btn-primary" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p style={{ textAlign: 'center', fontSize: 13, color: '#9e7c5a', marginTop: 20 }}>
          New to Recroix? <Link to="/register" style={{ color: '#c9a97a' }}>Create account</Link>
        </p>
      </div>
    </div>
  );
}