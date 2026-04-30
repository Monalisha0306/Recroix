import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth, API } from '../context/AuthContext';

export default function PostJob() {
  const { authHeader } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title:'', company:'', location:'', type:'Full-time', description:'', requirements:'', salary:'' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault(); setLoading(true);
    try {
      const payload = { ...form, requirements: form.requirements.split('\n').filter(r => r.trim()) };
      await axios.post(`${API}/jobs`, payload, { headers: authHeader() });
      navigate('/dashboard/recruiter');
    } catch (err) { setError(err.response?.data?.message || 'Failed to post job'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 28, marginBottom: 6 }}>Post a new role</h2>
      <p style={{ color: '#9e7c5a', fontSize: 14, marginBottom: 24 }}>Find exceptional talent for your team</p>
      {error && <p style={{ color: '#a32d2d', fontSize: 13, marginBottom: 16 }}>{error}</p>}
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <input name="title"    placeholder="Job title"              value={form.title}       onChange={handleChange} required />
          <input name="company"  placeholder="Company"                value={form.company}     onChange={handleChange} required />
          <input name="location" placeholder="Location"               value={form.location}    onChange={handleChange} required />
          <input name="salary"   placeholder="Salary range (optional)" value={form.salary}     onChange={handleChange} />
          <select name="type" value={form.type} onChange={handleChange}>
            <option>Full-time</option><option>Part-time</option>
            <option>Remote</option><option>Internship</option>
          </select>
          <textarea name="description"  placeholder="Job description..."           value={form.description}  onChange={handleChange} style={{ minHeight: 120, resize: 'vertical' }} required />
          <textarea name="requirements" placeholder="Requirements (one per line)..." value={form.requirements} onChange={handleChange} style={{ minHeight: 80,  resize: 'vertical' }} />
          <button type="submit" className="btn-primary" style={{ marginTop: 8 }} disabled={loading}>
            {loading ? 'Posting...' : 'Post this role'}
          </button>
        </form>
      </div>
    </div>
  );
}