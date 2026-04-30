import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

function RecroixLogo() {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  return (
    <svg width="220" height="54" viewBox="0 0 220 54" xmlns="http://www.w3.org/2000/svg">

      {/* Butterfly wings — left top */}
      <path d="M52,22 C44,8 30,8 32,18 C34,26 44,28 52,22"
        fill="none" stroke="#c9a97a" strokeWidth="0.9"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 0.2s' }}/>
      {/* Butterfly wings — right top */}
      <path d="M52,22 C60,8 74,8 72,18 C70,26 60,28 52,22"
        fill="none" stroke="#c9a97a" strokeWidth="0.9"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}/>
      {/* Butterfly wings — left bottom */}
      <path d="M52,22 C46,30 38,32 40,38 C42,42 48,40 52,34"
        fill="none" stroke="#c9a97a" strokeWidth="0.7"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 0.6s' }}/>
      {/* Butterfly wings — right bottom */}
      <path d="M52,22 C58,30 66,32 64,38 C62,42 56,40 52,34"
        fill="none" stroke="#c9a97a" strokeWidth="0.7"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 0.6s' }}/>

      {/* Inner wing detail left */}
      <path d="M52,22 C46,16 38,16 40,20"
        fill="none" stroke="#c9a97a" strokeWidth="0.4" opacity="0.5"
        style={{ opacity: show ? 0.5 : 0, transition: 'opacity 0.8s ease 0.8s' }}/>
      {/* Inner wing detail right */}
      <path d="M52,22 C58,16 66,16 64,20"
        fill="none" stroke="#c9a97a" strokeWidth="0.4" opacity="0.5"
        style={{ opacity: show ? 0.5 : 0, transition: 'opacity 0.8s ease 0.8s' }}/>

      {/* Body center dot */}
      <circle cx="52" cy="22" r="2.5" fill="#c9a97a"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.5s ease 0.5s' }}/>

      {/* Antennae left */}
      <line x1="52" y1="20" x2="44" y2="12" stroke="#c9a97a" strokeWidth="0.5"
        style={{ opacity: show ? 0.7 : 0, transition: 'opacity 0.5s ease 0.9s' }}/>
      <circle cx="44" cy="12" r="1.5" fill="#c9a97a"
        style={{ opacity: show ? 0.7 : 0, transition: 'opacity 0.5s ease 0.9s' }}/>
      {/* Antennae right */}
      <line x1="52" y1="20" x2="60" y2="12" stroke="#c9a97a" strokeWidth="0.5"
        style={{ opacity: show ? 0.7 : 0, transition: 'opacity 0.5s ease 0.9s' }}/>
      <circle cx="60" cy="12" r="1.5" fill="#c9a97a"
        style={{ opacity: show ? 0.7 : 0, transition: 'opacity 0.5s ease 0.9s' }}/>

      {/* Small sparkle dots on wings */}
      <circle cx="42" cy="16" r="1" fill="#c9a97a"
        style={{ opacity: show ? 0.6 : 0, transition: 'opacity 0.5s ease 1s' }}/>
      <circle cx="62" cy="16" r="1" fill="#c9a97a"
        style={{ opacity: show ? 0.6 : 0, transition: 'opacity 0.5s ease 1s' }}/>
      <circle cx="44" cy="30" r="1" fill="#c9a97a"
        style={{ opacity: show ? 0.4 : 0, transition: 'opacity 0.5s ease 1.1s' }}/>
      <circle cx="60" cy="30" r="1" fill="#c9a97a"
        style={{ opacity: show ? 0.4 : 0, transition: 'opacity 0.5s ease 1.1s' }}/>

      {/* RECROIX wordmark — slides in */}
      <text x="76" y="26"
        fontFamily="Georgia, serif"
        fontSize="20"
        fontWeight="300"
        letterSpacing="6"
        fill="#c9a97a"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateX(0px)' : 'translateX(-15px)',
          transition: 'all 0.8s ease 0.5s',
        }}>RECROIX</text>

      {/* Tagline */}
      <text x="76" y="38"
        fontFamily="sans-serif"
        fontSize="6.5"
        fontWeight="300"
        letterSpacing="3.5"
        fill="#9e7c5a"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 1s' }}>
        CAREER · CROSSROADS
      </text>

      {/* Decorative line */}
      <line x1="76" y1="43" x2="215" y2="43"
        stroke="#c9a97a" strokeWidth="0.4" opacity="0.4"
        style={{ opacity: show ? 0.4 : 0, transition: 'opacity 1s ease 1.1s' }}/>

      {/* Diamond left */}
      <polygon points="70,28 72.5,25.5 75,28 72.5,30.5" fill="#c9a97a"
        style={{ opacity: show ? 0.8 : 0, transition: 'opacity 0.5s ease 1.2s' }}/>
      {/* Diamond right */}
      <polygon points="212,28 214.5,25.5 217,28 214.5,30.5" fill="#c9a97a"
        style={{ opacity: show ? 0.8 : 0, transition: 'opacity 0.5s ease 1.3s' }}/>
    </svg>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };
  const dashboardLink = user?.role === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/candidate';

  return (
    <nav style={{
      background: 'rgba(10,6,14,0.82)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      padding: '6px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '0.5px solid rgba(201,169,122,0.2)',
      boxShadow: '0 4px 32px rgba(0,0,0,0.3)',
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <RecroixLogo />
      </Link>

      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        <Link to="/jobs" style={{ color: '#9e7c5a', fontSize: 11, textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Jobs</Link>
        {user ? (
          <>
            <Link to={dashboardLink} style={{ color: '#9e7c5a', fontSize: 11, textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Dashboard</Link>
            <span style={{ color: '#c9a97a', fontSize: 13, fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
              Hi, {user.name.split(' ')[0]}
            </span>
            <button onClick={handleLogout} style={{
              background: 'transparent',
              border: '0.5px solid rgba(158,124,90,0.6)',
              color: '#9e7c5a',
              padding: '6px 18px',
              borderRadius: 20,
              fontSize: 10,
              cursor: 'pointer',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}>Sign out</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#9e7c5a', fontSize: 11, textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Sign in</Link>
            <Link to="/register">
              <button style={{
                background: 'linear-gradient(135deg, rgba(201,169,122,0.2), rgba(201,169,122,0.1))',
                border: '0.5px solid rgba(201,169,122,0.6)',
                color: '#c9a97a',
                padding: '8px 22px',
                borderRadius: 20,
                fontSize: 10,
                cursor: 'pointer',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
              }}>Get started</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}