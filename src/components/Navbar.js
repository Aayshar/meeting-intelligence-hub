import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm font-bold">M</span>
        </div>
        <span className="text-gray-900 font-semibold text-lg">MeetMind</span>
      </div>

      <div className="flex items-center gap-6">
  <Link
    to="/"
    className={`text-sm font-medium transition-colors ${
      location.pathname === '/'
        ? 'text-purple-400'
        : 'text-gray-400 hover:text-purple'
    }`}
  >
    Home
  </Link>
  <Link
    to="/dashboard"
    className={`text-sm font-medium transition-colors ${
      location.pathname === '/dashboard'
        ? 'text-purple-400'
        : 'text-gray-400 hover:text-purple'
    }`}
  >
    Dashboard
  </Link>
  <Link
    to="/upload"
    className={`text-sm font-medium transition-colors ${
      location.pathname === '/upload'
        ? 'text-purple-400'
        : 'text-gray-400 hover:text-purple'
    }`}
  >
    Upload
  </Link>
</div>

      <Link
        to="/upload"
        className="bg-purple-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
      >
        + New Meeting
      </Link>
    </nav>
  );
}

export default Navbar;