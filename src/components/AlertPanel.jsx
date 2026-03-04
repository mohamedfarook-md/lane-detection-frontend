
import React from 'react';

const severityColors = {
  CRITICAL: 'bg-red-900 border-red-500 text-red-200',
  WARNING:  'bg-yellow-900 border-yellow-500 text-yellow-200',
  INFO:     'bg-blue-900 border-blue-500 text-blue-200',
};

const AlertPanel = ({ alerts }) => (
  <div className="bg-gray-800 rounded-xl p-4">
    <h3 className="text-lg font-semibold mb-3 text-white">🔔 Alerts</h3>
    <div className="space-y-2 max-h-64 overflow-y-auto">
      {alerts.length === 0 ? (
        <p className="text-gray-500 text-sm">No active alerts</p>
      ) : (
        alerts.map((a, i) => (
          <div key={i} className={`border rounded-lg px-3 py-2 text-sm ${severityColors[a.severity] || 'bg-gray-700'}`}>
            <p className="font-medium">{a.message}</p>
            <p className="text-xs opacity-70 mt-1">{a.type} • {a.severity}</p>
          </div>
        ))
      )}
    </div>
  </div>
);

export default AlertPanel;






