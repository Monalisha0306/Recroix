import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm]       = useState({ name:'', email:'', password:'', role:'candidate', company:'' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const user = await register(form.name, form.email, form.password, form.role, form.company);
      navigate(user.role === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/candidate');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
   <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: 420 }}>
        <h2 style={{ fontFamily: 'Georgia, serif', textAlign: 'center', marginBottom: 8, fontSize: 26 }}>Join Recroix</h2>
        <p style={{ textAlign: 'center', color: '#9e7c5a', fontSize: 13, marginBottom: 24 }}>Your career crossroads starts here</p>
        {error && <p style={{ color: '#a32d2d', fontSize: 13, marginBottom: 16, textAlign: 'center' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input name="name"     placeholder="Full name"     value={form.name}     onChange={handleChange} required />
          <input name="email"    placeholder="Email address" value={form.email}    onChange={handleChange} type="email"    required />
          <input name="password" placeholder="Password"      value={form.password} onChange={handleChange} type="password" required />
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="candidate">I am a Job Seeker</option>
            <option value="recruiter">I am a Recruiter</option>
          </select>
          {form.role === 'recruiter' && (
            <input name="company" placeholder="Company name" value={form.company} onChange={handleChange} />
          )}
          <button type="submit" className="btn-primary" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p style={{ textAlign: 'center', fontSize: 13, color: '#9e7c5a', marginTop: 20 }}>
          Already have an account? <Link to="/login" style={{ color: '#c9a97a' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}