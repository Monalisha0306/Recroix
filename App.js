import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar        from './components/Navbar';
import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import JobList       from './pages/JobList';
import JobDetail     from './pages/JobDetail';
import PostJob       from './pages/PostJob';
import CandidateDash from './pages/CandidateDashboard';
import RecruiterDash from './pages/RecruiterDashboard';
import './styles/recroix.css';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"                    element={<Home />} />
          <Route path="/login"               element={<Login />} />
          <Route path="/register"            element={<Register />} />
          <Route path="/jobs"                element={<JobList />} />
          <Route path="/jobs/:id"            element={<JobDetail />} />
          <Route path="/post-job"            element={<PostJob />} />
          <Route path="/dashboard/candidate" element={<CandidateDash />} />
          <Route path="/dashboard/recruiter" element={<RecruiterDash />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}