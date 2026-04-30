import { Link } from 'react-router-dom';
export default function Home() {
  return (
    <div style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
      <p style={{ fontSize: 12, letterSpacing: '.18em', color: '#c9a97a', marginBottom: 16, textTransform: 'uppercase' }}>Where talent meets opportunity</p>
<h1 style={{ 
  fontFamily: 'Georgia, serif', 
  fontSize: 52, 
  fontWeight: 700, 
  color: '#ffffff',    
  marginBottom: 20, 
  lineHeight: 1.2,
  textShadow: '0 2px 30px rgba(0,0,0,0.9), 0 0 60px rgba(0,0,0,0.8)'
}}>
  Your career<br />crossroads
</h1>
      <p style={{ color: '#9e7c5a', fontSize: 16, maxWidth: 420, marginBottom: 36, lineHeight: 1.7 }}>Recroix connects exceptional talent with the companies that deserve them.</p>
      <div style={{ display: 'flex', gap: 14 }}>
        <Link to="/jobs"><button className="btn-primary" style={{ fontSize: 14, padding: '12px 32px' }}>Browse roles</button></Link>
        <Link to="/register"><button className="btn-outline" style={{ fontSize: 14, padding: '12px 32px' }}>Get started</button></Link>
      </div>
    </div>
  );
}