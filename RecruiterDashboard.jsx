import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth, API } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function RecruiterDashboard() {
  const { authHeader } = useAuth();
  const [jobs, setJobs]     = useState([]);
  const [apps, setApps]     = useState({});
  const [loading, setLoading] = useState(true);
// eslint-disable-next-line react-hooks/exhaustive-deps
useEffect(() => {
    axios.get(`${API}/jobs/my`, { headers: authHeader() })
      .then(r => setJobs(r.data))
      .finally(() => setLoading(false));
  }, []);

  const loadApplicants = async jobId => {
    if (apps[jobId]) { setApps(prev => ({ ...prev, [jobId]: null })); return; }
    const { data } = await axios.get(`${API}/applications/job/${jobId}`, { headers: authHeader() });
    setApps(prev => ({ ...prev, [jobId]: data }));
  };

  const updateStatus = async (appId, status, jobId) => {
    await axios.put(`${API}/applications/${appId}/status`, { status }, { headers: authHeader() });
    setApps(prev => ({
      ...prev,
      [jobId]: prev[jobId].map(a => a._id === appId ? { ...a, status } : a)
    }));
  };

  const deleteJob = async jobId => {
    if (!window.confirm('Delete this job posting?')) return;
    await axios.delete(`${API}/jobs/${jobId}`, { headers: authHeader() });
    setJobs(prev => prev.filter(j => j._id !== jobId));
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h2 style={{ fontSize: 28, marginBottom: 4 }}>Recruiter Dashboard</h2>
          <p style={{ color: '#9e7c5a', fontSize: 14 }}>Manage your postings and review talent</p>
        </div>
        <Link to="/post-job"><button className="btn-primary">+ Post new role</button></Link>
      </div>

      {loading ? <p style={{ color: '#9e7c5a' }}>Loading...</p>
      : jobs.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: '#9e7c5a', marginBottom: 16 }}>No jobs posted yet</p>
          <Link to="/post-job"><button className="btn-primary">Post your first role</button></Link>
        </div>
      ) : jobs.map(job => (
        <div key={job._id} className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <h3 style={{ fontSize: 18, marginBottom: 4 }}>{job.title}</h3>
              <p style={{ fontSize: 13, color: '#9e7c5a' }}>{job.company} · {job.location} · {job.type}</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => loadApplicants(job._id)} className="btn-outline" style={{ fontSize: 12 }}>
                {apps[job._id] ? 'Hide' : 'View applicants'}
              </button>
              <button onClick={() => deleteJob(job._id)} style={{
                background: 'transparent', border: '0.5px solid rgba(240,149,149,0.5)',
                color: '#F09595', padding: '6px 14px', borderRadius: 20, fontSize: 12, cursor: 'pointer'
              }}>Delete</button>
            </div>
          </div>

          {apps[job._id] && (
            apps[job._id].length === 0
            ? <p style={{ fontSize: 13, color: '#9e7c5a', padding: '12px 0' }}>No applicants yet</p>
            : (
              <div style={{ borderTop: '0.5px solid rgba(201,169,122,0.2)', paddingTop: 12 }}>
                <p style={{ fontSize: 12, color: '#9e7c5a', marginBottom: 10 }}>
                  {apps[job._id].length} applicant(s) — sorted by ATS score
                </p>

                {apps[job._id].map(app => (
                  <div key={app._id} style={{
                    padding: '14px 0',
                    borderBottom: '0.5px solid rgba(201,169,122,0.1)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 14, fontWeight: 500, color: '#eaeaea', marginBottom: 2 }}>
                          {app.candidate.name}
                        </p>
                        <p style={{ fontSize: 12, color: '#9e7c5a', marginBottom: 8 }}>
                          {app.candidate.email}
                        </p>

                        {app.atsScore !== undefined && (
                          <div style={{ marginBottom: 8 }}>

                            {/* Score badge + bar */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                              <div style={{
                                background: app.atsScore >= 80 ? 'rgba(39,80,10,0.3)' :
                                            app.atsScore >= 60 ? 'rgba(12,68,124,0.3)' :
                                            app.atsScore >= 40 ? 'rgba(99,56,6,0.3)' : 'rgba(121,31,31,0.3)',
                                border: `0.5px solid ${app.atsScore >= 80 ? '#3B6D11' : app.atsScore >= 60 ? '#185FA5' : app.atsScore >= 40 ? '#854F0B' : '#A32D2D'}`,
                                borderRadius: 20, padding: '3px 12px', fontSize: 11,
                                color: app.atsScore >= 80 ? '#97C459' : app.atsScore >= 60 ? '#85B7EB' : app.atsScore >= 40 ? '#FAC775' : '#F09595',
                                fontWeight: 500, letterSpacing: '0.05em',
                              }}>
                                ATS {app.atsScore}% — Grade {app.atsDetails?.grade}
                              </div>
                              <div style={{ width: 100, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                                <div style={{
                                  width: `${app.atsScore}%`, height: '100%', borderRadius: 4,
                                  background: app.atsScore >= 80 ? '#3B6D11' : app.atsScore >= 60 ? '#185FA5' : app.atsScore >= 40 ? '#854F0B' : '#A32D2D',
                                }}/>
                              </div>
                            </div>

                            {/* Recommendation */}
                            <p style={{ fontSize: 11, color: '#c9a97a', marginBottom: 6, fontStyle: 'italic' }}>
                              {app.atsDetails?.recommendation}
                            </p>

                            {/* Matched skills */}
                            {app.atsDetails?.matchedSkills?.length > 0 && (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 4 }}>
                                {app.atsDetails.matchedSkills.slice(0, 6).map((s, i) => (
                                  <span key={i} style={{
                                    fontSize: 10, padding: '2px 8px', borderRadius: 10,
                                    background: 'rgba(59,109,17,0.2)', color: '#97C459',
                                    border: '0.5px solid rgba(59,109,17,0.4)',
                                  }}>{s}</span>
                                ))}
                              </div>
                            )}

                            {/* Missing skills */}
                            {app.atsDetails?.missingSkills?.length > 0 && (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                {app.atsDetails.missingSkills.slice(0, 4).map((s, i) => (
                                  <span key={i} style={{
                                    fontSize: 10, padding: '2px 8px', borderRadius: 10,
                                    background: 'rgba(162,45,45,0.2)', color: '#F09595',
                                    border: '0.5px solid rgba(162,45,45,0.4)',
                                  }}>{s}</span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Right controls */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', marginLeft: 16 }}>
                        <a href={`http://localhost:5000/${app.resume}`} target="_blank" rel="noreferrer"
                          style={{ fontSize: 11, color: '#c9a97a', textDecoration: 'none', letterSpacing: '0.05em' }}>
                          View Resume
                        </a>
                        <select value={app.status}
                          onChange={e => updateStatus(app._id, e.target.value, job._id)}
                          style={{ width: 'auto', padding: '4px 8px', fontSize: 11 }}>
                          <option value="pending">Pending</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="shortlisted">Shortlisted</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}