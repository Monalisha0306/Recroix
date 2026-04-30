import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth, API } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const { user, authHeader } = useAuth();
  const [job, setJob]               = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [message, setMessage]       = useState('');
  const [msgType, setMsgType]       = useState('');
  const [loading, setLoading]       = useState(false);

  useEffect(() => { axios.get(`${API}/jobs/${id}`).then(r => setJob(r.data)); }, [id]);

  const handleResumeUpload = async e => {
    const formData = new FormData();
    formData.append('resume', e.target.files[0]);
    try {
      await axios.post(`${API}/applications/upload-resume`, formData, {
        headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Resume uploaded successfully!'); setMsgType('success');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Upload failed'); setMsgType('error');
    }
  };

  const handleApply = async () => {
    setLoading(true);
    try {
      await axios.post(`${API}/applications/apply`, { jobId: id, coverLetter }, { headers: authHeader() });
      setMessage('Application submitted! Good luck.'); setMsgType('success');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Application failed'); setMsgType('error');
    } finally { setLoading(false); }
  };

  if (!job) return <p style={{ textAlign: 'center', padding: '4rem', color: '#9e7c5a' }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1rem' }}>
      <div className="card" style={{ marginBottom: 20 }}>
        <span className="badge" style={{ marginBottom: 12, display: 'inline-block' }}>{job.type}</span>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 30, marginBottom: 8 }}>{job.title}</h1>
        <p style={{ color: '#9e7c5a', fontSize: 15, marginBottom: 16 }}>{job.company} · {job.location}</p>
        <p style={{ fontSize: 14, lineHeight: 1.8, color: '#4a2e1a' }}>{job.description}</p>
        {job.requirements?.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <h4 style={{ fontFamily: 'Georgia, serif', marginBottom: 10 }}>Requirements</h4>
            <ul style={{ paddingLeft: 20 }}>
              {job.requirements.map((r, i) => <li key={i} style={{ fontSize: 14, color: '#4a2e1a', marginBottom: 6 }}>{r}</li>)}
            </ul>
          </div>
        )}
      </div>
      {user?.role === 'candidate' && (
        <div className="card">
          <h3 style={{ fontFamily: 'Georgia, serif', marginBottom: 16 }}>Apply for this role</h3>
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 13, color: '#9e7c5a', marginBottom: 8 }}>Upload your resume (PDF or DOC)</p>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} style={{ padding: '8px 0', border: 'none', background: 'transparent' }} />
          </div>
          <textarea placeholder="Cover letter (optional)..." value={coverLetter} onChange={e => setCoverLetter(e.target.value)} style={{ minHeight: 100, marginBottom: 14, resize: 'vertical' }} />
          {message && <p style={{ fontSize: 13, marginBottom: 14, color: msgType === 'success' ? '#3B6D11' : '#a32d2d' }}>{message}</p>}
          <button className="btn-primary" onClick={handleApply} disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Submitting...' : 'Submit application'}
          </button>
        </div>
      )}
    </div>
  );
}