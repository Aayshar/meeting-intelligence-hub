import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/UploadPage';
import MeetingDetail from './pages/MeetingDetail';

function WithNav({ children }) {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      {children}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<WithNav><Dashboard /></WithNav>} />
        <Route path="/upload" element={<WithNav><UploadPage /></WithNav>} />
        <Route path="/meeting/:id" element={<WithNav><MeetingDetail /></WithNav>} />
      </Routes>
    </Router>
  );
}

export default App;