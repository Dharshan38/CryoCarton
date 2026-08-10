import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TelemetryModal({ device, onClose }) {
  if (!device) return null;

  const isBreach = device.status === 'Breach';
  const labels = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', 'Now'];

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: device.tempHistory || [4.0, 4.2, 4.1, 4.3, 4.2],
        borderColor: isBreach ? '#D93025' : '#0B57D0',
        backgroundColor: isBreach ? 'rgba(217, 48, 37, 0.1)' : 'rgba(11, 87, 208, 0.1)',
        fill: true,
        tension: 0.35,
        borderWidth: 2.5,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        min: 0,
        max: 10,
        grid: { color: '#EDF2F7' },
        title: { display: true, text: 'Temperature (°C)' }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  return (
    <div className={`modal-backdrop ${device ? 'active' : ''}`}>
      <div class="modal-dialog modal-lg">
        <div class="modal-header">
          <div>
            <h3 class="modal-title">{device.hwName} ({device.codeName})</h3>
            <div class="modal-subtitle">Device ID: {device.id} | Battery: {device.battery}%</div>
          </div>
          <button class="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div class="modal-body">
          <div class="telemetry-stats-row">
            <div class="stat-pill">
              <span class="pill-label">Temp</span>
              <span class="pill-val">{device.temp}°C</span>
            </div>
            <div class="stat-pill">
              <span class="pill-label">Status</span>
              <span class="pill-val">{device.status}</span>
            </div>
            <div class="stat-pill">
              <span class="pill-label">Battery</span>
              <span class="pill-val">{device.battery}%</span>
            </div>
            <div class="stat-pill">
              <span class="pill-label">Optimal Range</span>
              <span class="pill-val">2.0°C - 8.0°C</span>
            </div>
          </div>

          <div class="chart-container">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
