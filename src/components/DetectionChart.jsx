import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, LineElement, CategoryScale,
  LinearScale, PointElement, Tooltip, Legend
} from 'chart.js';
import { getHistory } from '../services/api';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const DetectionChart = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const history = await getHistory();
      const labels = history.slice(0, 10).map((_, i) => `T-${i}`).reverse();
      const offsets = history.slice(0, 10).map(h => h.lane_info?.offset ?? 0).reverse();
      setChartData({
        labels,
        datasets: [{
          label: 'Lane Offset (%)',
          data: offsets,
          borderColor: '#60a5fa',
          backgroundColor: 'rgba(96,165,250,0.1)',
          tension: 0.4,
          fill: true
        }]
      });
    };
    load();
    const i = setInterval(load, 5000);
    return () => clearInterval(i);
  }, []);

  if (!chartData) return null;

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h3 className="text-lg font-semibold mb-3 text-white">📊 Lane Offset History</h3>
      <Line data={chartData} options={{
        responsive: true,
        plugins: { legend: { labels: { color: '#fff' } } },
        scales: {
          x: { ticks: { color: '#aaa' }, grid: { color: '#374151' } },
          y: { ticks: { color: '#aaa' }, grid: { color: '#374151' } }
        }
      }} />
    </div>
  );
};

export default DetectionChart;































