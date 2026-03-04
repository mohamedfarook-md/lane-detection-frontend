
// import React, { useEffect, useState } from 'react';
// import { getHistory } from '../services/api';

// const History = () => {
//   const [logs, setLogs] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const load = async () => {
//       const data = await getHistory();
//       setLogs(data);
//       setLoading(false);
//     };
//     load();
//   }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold text-white mb-4">Detection History</h1>
//       {loading ? (
//         <p className="text-gray-400">Loading...</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full text-sm text-left text-gray-300">
//             <thead className="text-xs text-gray-400 uppercase bg-gray-700">
//               <tr>
//                 <th className="px-4 py-3">Timestamp</th>
//                 <th className="px-4 py-3">Signs Detected</th>
//                 <th className="px-4 py-3">Lane Offset</th>
//                 <th className="px-4 py-3">Curvature</th>
//                 <th className="px-4 py-3">Alerts</th>
//               </tr>
//             </thead>
//             <tbody>
//               {logs.map((log, i) => (
//                 <tr key={i} className="border-b border-gray-700 hover:bg-gray-800">
//                   <td className="px-4 py-3 whitespace-nowrap">
//                     {new Date(log.timestamp).toLocaleString()}
//                   </td>
//                   <td className="px-4 py-3">
//                     {log.signs_detected?.map(s => s.label).join(', ') || '—'}
//                   </td>
//                   <td className="px-4 py-3">
//                     <span className={Math.abs(log.lane_info?.offset ?? 0) > 20 ? 'text-red-400' : 'text-green-400'}>
//                       {log.lane_info?.offset ?? 0}%
//                     </span>
//                   </td>
//                   <td className="px-4 py-3 capitalize">{log.lane_info?.curvature ?? '—'}</td>
//                   <td className="px-4 py-3">{log.alerts?.length ?? 0} alert(s)</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default History;




























import React, { useEffect, useState } from 'react';
import { getHistory } from '../services/api';

const History = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getHistory();
        setLogs(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Failed to load history");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-white mb-4">
        📜 Detection History
      </h1>

      {loading && <p className="text-gray-400">Loading...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && logs.length === 0 && (
        <p className="text-gray-400">No history available.</p>
      )}

      {!loading && logs.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-gray-700">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Signs</th>
                <th className="px-4 py-3">Lane Offset</th>
                <th className="px-4 py-3">Curvature</th>
                <th className="px-4 py-3">Alerts</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, i) => (
                <tr key={i} className="border-b border-gray-700 hover:bg-gray-800">
                  <td className="px-4 py-3 whitespace-nowrap">
                    {log.timestamp
                      ? new Date(log.timestamp).toLocaleString()
                      : "—"}
                  </td>

                  <td className="px-4 py-3">
                    {log.signs_detected?.length
                      ? log.signs_detected.map(s => s.label).join(', ')
                      : "—"}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={
                        Math.abs(log.lane_info?.offset ?? 0) > 20
                          ? "text-red-400"
                          : "text-green-400"
                      }
                    >
                      {log.lane_info?.offset ?? 0}%
                    </span>
                  </td>

                  <td className="px-4 py-3 capitalize">
                    {log.lane_info?.curvature ?? "—"}
                  </td>

                  <td className="px-4 py-3">
                    {log.alerts?.length ?? 0} alert(s)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default History;