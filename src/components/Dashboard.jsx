import React, { useState, useEffect } from 'react';
import VideoFeed from './VideoFeed';
import AlertPanel from './AlertPanel';
import DetectionChart from './DetectionChart';
import { getStats } from '../services/api';

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({ total_detections: 0 });
  const [laneInfo, setLaneInfo] = useState({});
  const [signs, setSigns] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      const data = await getStats();
      setStats(data);
    };
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleDetection = (data) => {
    if (data.alerts) setAlerts(data.alerts);
    if (data.lane_info) setLaneInfo(data.lane_info);
    if (data.signs) setSigns(data.signs);
  };

  return (
    <div className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-4">

      {/* Left: Video Feed */}
      <div className="lg:col-span-2 space-y-4">
        <VideoFeed onDetection={handleDetection} />

        {/* Lane Info Card */}
        <div className="bg-gray-800 rounded-xl p-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-gray-400 text-sm">Lane Offset</p>
            <p className={`text-2xl font-bold ${Math.abs(laneInfo.offset || 0) > 20 ? 'text-red-400' : 'text-green-400'}`}>
              {laneInfo.offset_smoothed ?? laneInfo.offset ?? '0'}%
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Curvature</p>
            <p className="text-2xl font-bold text-blue-400 capitalize">
              {laneInfo.curvature ?? 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Total Detections</p>
            <p className="text-2xl font-bold text-yellow-400">{stats.total_detections}</p>
          </div>
        </div>

        {/* Detection Chart */}
        <DetectionChart />
      </div>

      {/* Right: Alert Panel + Signs */}
      <div className="space-y-4">
        <AlertPanel alerts={alerts} />

        {/* Detected Signs */}
        <div className="bg-gray-800 rounded-xl p-4">
          <h3 className="text-lg font-semibold mb-3 text-white">🚦 Detected Signs</h3>
          {signs.length === 0 ? (
            <p className="text-gray-500 text-sm">No signs detected</p>
          ) : (
            <ul className="space-y-2">
              {signs.map((s, i) => (
                <li key={i} className="flex justify-between bg-gray-700 rounded-lg px-3 py-2 text-sm">
                  <span className="text-white">{s.label ?? s}</span>
                  {s.confidence && (
                    <span className="text-green-400">{(s.confidence * 100).toFixed(0)}%</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;




























// import React, { useState, useEffect } from 'react';
// import VideoFeed from './VideoFeed';
// import AlertPanel from './AlertPanel';
// import DetectionChart from './DetectionChart';
// import { getStats, getLatestDetection } from '../services/api';

// const Dashboard = () => {
//   const [alerts, setAlerts] = useState([]);
//   const [stats, setStats] = useState({ total_detections: 0 });
//   const [laneInfo, setLaneInfo] = useState({});
//   const [signs, setSigns] = useState([]);

//   // Stats polling
//   useEffect(() => {
//     const fetchStats = async () => {
//       const data = await getStats();
//       setStats(data || {});
//     };

//     fetchStats();
//     const interval = setInterval(fetchStats, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Latest detection polling
//   useEffect(() => {
//     const fetchLatest = async () => {
//       const data = await getLatestDetection();
//       if (!data) return;

//       setAlerts(data.alerts || []);
//       setLaneInfo(data.lane_info || {});
//       setSigns(data.signs_detected || []);
//     };

//     fetchLatest();
//     const interval = setInterval(fetchLatest, 2000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-4">

//       <div className="lg:col-span-2 space-y-4">
//         <VideoFeed />

//         <div className="bg-gray-800 rounded-xl p-4 grid grid-cols-3 gap-4 text-center">
//           <div>
//             <p className="text-gray-400 text-sm">Lane Offset</p>
//             <p className={`text-2xl font-bold ${Math.abs(laneInfo.offset || 0) > 20 ? 'text-red-400' : 'text-green-400'}`}>
//               {laneInfo.offset ?? 0}%
//             </p>
//           </div>

//           <div>
//             <p className="text-gray-400 text-sm">Curvature</p>
//             <p className="text-2xl font-bold text-blue-400 capitalize">
//               {laneInfo.curvature ?? 'N/A'}
//             </p>
//           </div>

//           <div>
//             <p className="text-gray-400 text-sm">Total Detections</p>
//             <p className="text-2xl font-bold text-yellow-400">
//               {stats.total_detections ?? 0}
//             </p>
//           </div>
//         </div>

//         <DetectionChart />
//       </div>

//       <div className="space-y-4">
//         <AlertPanel alerts={alerts} />

//         <div className="bg-gray-800 rounded-xl p-4">
//           <h3 className="text-lg font-semibold mb-3 text-white">
//             🚦 Detected Signs
//           </h3>

//           {signs.length === 0 ? (
//             <p className="text-gray-500 text-sm">No signs detected</p>
//           ) : (
//             <ul className="space-y-2">
//               {signs.map((s, i) => (
//                 <li key={i} className="flex justify-between bg-gray-700 rounded-lg px-3 py-2 text-sm">
//                   <span className="text-white">{s.label}</span>
//                   {s.confidence && (
//                     <span className="text-green-400">
//                       {(s.confidence * 100).toFixed(0)}%
//                     </span>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;