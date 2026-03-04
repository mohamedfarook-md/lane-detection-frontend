import React from 'react';
import Dashboard from '../components/Dashboard';


const Home = () => (
  <main>
    <div className="px-6 py-4 border-b border-gray-700">
      <h1 className="text-xl font-bold text-white">Live Detection Dashboard</h1>
      <p className="text-gray-400 text-sm mt-1">Real-time traffic sign & lane monitoring</p>
    </div>
    <Dashboard />
  </main>
);

export default Home;