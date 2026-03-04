import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="bg-gray-800 border-b border-gray-700 px-6 py-3 flex justify-between items-center">
    <div className="flex items-center gap-3">
      <span className="text-2xl">🚗</span>
      <span className="font-bold text-white text-lg">AI Traffic Detection</span>
    </div>
    <div className="flex gap-6 text-sm text-gray-300">
      <Link to="/" className="hover:text-white transition">Dashboard</Link>
      <Link to="/history" className="hover:text-white transition">History</Link>
    </div>
  </nav>
);

export default Navbar;