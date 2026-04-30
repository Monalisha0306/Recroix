import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { API } from '../context/AuthContext';

export default function JobList() {
  const [jobs, setJobs]         = useState([]);
  const [keyword, setKeyword]   = useState('');
  const [location, setLocation] = useState('');
  const [type, setType]         = useState('');
  const [loading, setLoading]   = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API}/jobs`, { params: { keyword, location, type } });
      setJobs(data);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchJobs(); }, []);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 28, marginBottom: 6 }}>Find your next role</h2>
      <p style={{ color: '#9e7c5a', marginBottom: 24, fontSize: 14 }}>Discover opportunities curated for exceptional talent</p>
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        <input placeholder="Job title or keyword" value={keyword}  onChange={e => setKeyword(e.target.value)}  style={{ flex: 2, minWidth: 160 }} />
        <input placeholder="Location"             value={location} onChange={e => setLocation(e.target.value)} style={{ flex: 1, minWidth: 120 }} />
        <select value={type} onChange={e => setType(e.target.value)} style={{ flex: 1, minWidth: 120 }}>
          <option value="">All types</option>
          <option>Full-time</option><option>Part-time</option>
          <option>Remote</option><option>Internship</option>
        </select>
        <button className="btn-primary" onClick={fetchJobs}>Search</button>
      </div>
      {loading ? (
        <p style={{ color: '#9e7c5a', textAlign: 'center' }}>Loading opportunities...</p>
      ) : jobs.length === 0 ? (
        <p style={{ color: '#9e7c5a', textAlign: 'center' }}>No jobs found. Try a different search.</p>
      ) : (
        jobs.map(job => (
          <div key={job._id} className="card" style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontFamily: 'Georgia, serif', fontSize: 18, marginBottom: 4 }}>{job.title}</h3>
              <p style={{ color: '#9e7c5a', fontSize: 13, marginBottom: 8 }}>{job.company} · {job.location}</p>
              <span className="badge">{job.type}</span>
              {job.salary !== 'Not disclosed' && <span style={{ fontSize: 12, color: '#9e7c5a', marginLeft: 10 }}>{job.salary}</span>}
            </div>
            <Link to={`/jobs/${job._id}`}><button className="btn-outline" style={{ whiteSpace: 'nowrap' }}>View role</button></Link>
          </div>
        ))
      )}
    </div>
  );
}