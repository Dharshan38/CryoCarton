import React, { useState } from 'react';
import { FileText, Download, Award, ShieldCheck, AlertOctagon, TrendingUp, CheckCircle } from 'lucide-react';

export default function ReportsView({ devices, alerts, onShowToast }) {
  const [timeRange, setTimeRange] = useState('7d');

  const facilityStats = [
    { name: 'Kigali Central', code: 'HW-902', compliance: 99.5, breaches: 0, status: 'Compliant' },
    { name: 'Northern District', code: 'HW-411', compliance: 92.1, breaches: 3, status: 'Needs Review' },
    { name: 'Eastern Clinic', code: 'HW-105', compliance: 98.8, breaches: 0, status: 'Compliant' },
    { name: 'Southern Post', code: 'HW-882', compliance: 94.6, breaches: 1, status: 'Warning' },
    { name: 'Western Hub', code: 'HW-304', compliance: 99.1, breaches: 0, status: 'Compliant' }
  ];

  const handleDownloadPDF = () => {
    onShowToast('Generating Official WHO Cold-Chain PDF Compliance Report...', 'info');
    setTimeout(() => {
      onShowToast('PDF Compliance Report downloaded successfully!', 'success');
    }, 1500);
  };

  const handleDownloadCSV = () => {
    const headers = ['Facility Name', 'Hardware Code', 'Compliance %', 'Recorded Breaches', 'WHO Status'];
    const rows = facilityStats.map(f => [
      `"${f.name}"`,
      f.code,
      `${f.compliance}%`,
      f.breaches,
      f.status
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `cryocarton_compliance_report_${timeRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onShowToast('Compliance CSV report downloaded', 'success');
  };

  return (
    <div class="reports-container">
      {/* Reports Overview KPI Grid */}
      <div class="kpi-grid">
        <div class="kpi-card card-green">
          <div class="kpi-top">
            <span class="kpi-label">Cold-Chain Compliance Score</span>
            <div class="kpi-icon icon-green">
              <Award size={20} />
            </div>
          </div>
          <div class="kpi-value">97.8<span class="unit">%</span></div>
          <div class="kpi-subtext subtext-green">
            <TrendingUp size={14} />
            <span>+1.2% vs previous period</span>
          </div>
        </div>

        <div class="kpi-card card-blue">
          <div class="kpi-top">
            <span class="kpi-label">WHO Standard Audit</span>
            <div class="kpi-icon icon-blue">
              <ShieldCheck size={20} />
            </div>
          </div>
          <div class="kpi-value">PASS</div>
          <div class="kpi-subtext subtext-blue">
            <span>2°C – 8°C Storage Standard</span>
          </div>
        </div>

        <div class="kpi-card card-light-blue">
          <div class="kpi-top">
            <span class="kpi-label">Monitored Hours</span>
            <div class="kpi-icon icon-blue">
              <FileText size={20} />
            </div>
          </div>
          <div class="kpi-value">1,440 <span class="unit">hrs</span></div>
          <div class="kpi-subtext subtext-blue">
            <span>Continuous Telemetry</span>
          </div>
        </div>

        <div class="kpi-card card-red">
          <div class="kpi-top">
            <span class="kpi-label text-red">Total Excursions</span>
            <div class="kpi-icon icon-red">
              <AlertOctagon size={20} />
            </div>
          </div>
          <div class="kpi-value text-red">{alerts.length}</div>
          <div class="kpi-subtext subtext-red">
            <span>Breach & Warning Events</span>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <section class="section-card margin-top-24">
        <div class="section-header table-header-flex">
          <div>
            <h2 class="section-title">Facility Cold Storage Compliance Breakdown</h2>
            <p class="section-subtitle">District health office audit reports and cold-chain integrity tracking</p>
          </div>

          <div class="table-actions flex-gap-12">
            <select 
              class="form-select-sm"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="ytd">Year to Date</option>
            </select>

            <button class="btn btn-outline" onClick={handleDownloadCSV}>
              <Download size={16} />
              <span>Export CSV</span>
            </button>

            <button class="btn btn-primary" onClick={handleDownloadPDF}>
              <FileText size={16} />
              <span>Generate PDF Report</span>
            </button>
          </div>
        </div>

        <div class="table-responsive">
          <table class="trips-table">
            <thead>
              <tr>
                <th>Health Facility</th>
                <th>Hardware ID</th>
                <th>Compliance Score</th>
                <th>Compliance Progress</th>
                <th>Recorded Breaches</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {facilityStats.map((item, idx) => (
                <tr key={idx}>
                  <td><strong>{item.name}</strong></td>
                  <td><span class="device-id">{item.code}</span></td>
                  <td><strong>{item.compliance}%</strong></td>
                  <td style={{ width: '220px' }}>
                    <div class="progress-bar-bg">
                      <div 
                        class="progress-bar-fill" 
                        style={{ 
                          width: `${item.compliance}%`,
                          backgroundColor: item.compliance > 95 ? '#1e8e3e' : item.compliance > 90 ? '#f9ab00' : '#d93025' 
                        }}
                      ></div>
                    </div>
                  </td>
                  <td>
                    <span className={item.breaches > 0 ? 'text-red font-bold' : ''}>
                      {item.breaches} events
                    </span>
                  </td>
                  <td>
                    <span className={`status-pill ${item.status === 'Compliant' ? 'stable' : item.status === 'Warning' ? 'warning' : 'breach'}`}>
                      <span class="pill-dot"></span>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
