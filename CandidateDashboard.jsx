import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth, API } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const statusColors = {
  pending:     { bg: 'rgba(99,56,6,0.3)',   color: '#FAC775' },
  reviewed:    { bg: 'rgba(12,68,124,0.3)', color: '#85B7EB' },
  shortlisted: { bg: 'rgba(39,80,10,0.3)', color: '#97C459' },
  rejected:    { bg: 'rgba(121,31,31,0.3)', color: '#F09595' },
};

export default function CandidateDashboard() {
  const { user, authHeader } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    axios.get(`${API}/applications/my`, { headers: authHeader() })
      .then(r => setApplications(r.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontSize: 28, marginBottom: 4 }}>
        Welcome back, {user?.name?.split(' ')[0]}
      </h2>
      <p style={{ color: '#9e7c5a', fontSize: 14, marginBottom: 28 }}>
        Track your applications below
      </p>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 28 }}>
        {['pending','reviewed','shortlisted','rejected'].map(s => (
          <div key={s} className="card" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: 22, fontWeight: 500, color: statusColors[s].color }}>
              {applications.filter(a => a.status === s).length}
            </div>
            <div style={{ fontSize: 11, color: statusColors[s].color, textTransform: 'capitalize', marginTop: 4 }}>
              {s}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 18 }}>My applications</h3>
        <Link to="/jobs"><button className="btn-outline" style={{ fontSize: 12 }}>Browse more jobs</button></Link>
      </div>

      {loading ? (
        <p style={{ color: '#9e7c5a' }}>Loading...</p>
      ) : applications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: '#9e7c5a', marginBottom: 16 }}>No applications yet</p>
          <Link to="/jobs"><button className="btn-primary">Find your first role</button></Link>
        </div>
      ) : (
        applications.map(app => (
          <div key={app._id} className="card" style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h4 style={{ fontSize: 16, marginBottom: 4 }}>{app.job?.title}</h4>
                <p style={{ fontSize: 13, color: '#9e7c5a' }}>
                  {app.job?.company} · {app.job?.location}
                </p>
                <p style={{ fontSize: 11, color: '#9e7c5a', marginTop: 4 }}>
                  Applied {new Date(app.createdAt).toLocaleDateString()}
                </p>

                {/* ATS Score */}
                {app.atsScore > 0 && (
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      fontSize: 10, padding: '2px 10px', borderRadius: 10,
                      background: app.atsScore >= 80 ? 'rgba(39,80,10,0.3)' :
                                  app.atsScore >= 60 ? 'rgba(12,68,124,0.3)' : 'rgba(99,56,6,0.3)',
                      color: app.atsScore >= 80 ? '#97C459' :
                             app.atsScore >= 60 ? '#85B7EB' : '#FAC775',
                      border: `0.5px solid ${app.atsScore >= 80 ? '#3B6D11' :
                               app.atsScore >= 60 ? '#185FA5' : '#854F0B'}`,
                    }}>
                      ATS Score: {app.atsScore}%
                    </span>
                    <div style={{ width: 60, height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{
                        width: `${app.atsScore}%`, height: '100%', borderRadius: 4,
                        background: app.atsScore >= 80 ? '#3B6D11' :
                                    app.atsScore >= 60 ? '#185FA5' : '#854F0B',
                      }}/>
                    </div>
                  </div>
                )}
              </div>

              {/* Status badge */}
              <span style={{
                padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 500,
                background: statusColors[app.status]?.bg,
                color: statusColors[app.status]?.color,
                textTransform: 'capitalize',
                whiteSpace: 'nowrap',
              }}>{app.status}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}