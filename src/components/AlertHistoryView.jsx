import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, Clock, Download, Search, Eye, Check } from 'lucide-react';

export default function AlertHistoryView({ 
  alerts, 
  onAcknowledgeAlert, 
  onResolveAlert, 
  onSelectDevice,
  onShowToast
}) {
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = (
      filterSeverity === 'all' || 
      (filterSeverity === 'breach' && alert.severity === 'Breach') ||
      (filterSeverity === 'warning' && alert.severity === 'Warning') ||
      (filterSeverity === 'unresolved' && alert.status !== 'Resolved') ||
      (filterSeverity === 'resolved' && alert.status === 'Resolved')
    );

    const matchesSearch = (
      alert.hwName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.deviceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.codeName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return matchesSeverity && matchesSearch;
  });

  const totalAlerts = alerts.length;
  const activeBreaches = alerts.filter(a => a.severity === 'Breach' && a.status !== 'Resolved').length;
  const activeWarnings = alerts.filter(a => a.severity === 'Warning' && a.status !== 'Resolved').length;
  const resolvedCount = alerts.filter(a => a.status === 'Resolved').length;

  const handleExportCSV = () => {
    const headers = ['Timestamp', 'Device ID', 'Facility Name', 'Severity', 'Recorded Temp', 'Status'];
    const rows = alerts.map(a => [
      a.timestamp,
      a.deviceId,
      `"${a.hwName}"`,
      a.severity,
      `${a.temp}°C`,
      a.status
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `cryocarton_alert_log_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onShowToast('Alert log exported as CSV file', 'success');
  };

  return (
    <div class="alert-history-container">
      {/* Alert KPI Summary Grid */}
      <div class="kpi-grid">
        <div class="kpi-card card-red">
          <div class="kpi-top">
            <span class="kpi-label text-red">Active Breaches</span>
            <div class="kpi-icon icon-red">
              <ShieldAlert size={20} />
            </div>
          </div>
          <div class="kpi-value text-red">{activeBreaches}</div>
          <div class="kpi-subtext subtext-red">
            <span class="dot-indicator dot-red"></span>
            <span>Immediate Attention Needed</span>
          </div>
        </div>

        <div class="kpi-card card-light-blue">
          <div class="kpi-top">
            <span class="kpi-label">Active Warnings</span>
            <div class="kpi-icon icon-blue">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div class="kpi-value">{activeWarnings}</div>
          <div class="kpi-subtext subtext-blue">
            <span>Near Threshold Deviation</span>
          </div>
        </div>

        <div class="kpi-card card-green">
          <div class="kpi-top">
            <span class="kpi-label">Resolved Incidents</span>
            <div class="kpi-icon icon-green">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div class="kpi-value">{resolvedCount}</div>
          <div class="kpi-subtext subtext-green">
            <span>Resolved & Audited</span>
          </div>
        </div>

        <div class="kpi-card card-blue">
          <div class="kpi-top">
            <span class="kpi-label">Total Logged Alerts</span>
            <div class="kpi-icon icon-blue">
              <Clock size={20} />
            </div>
          </div>
          <div class="kpi-value">{totalAlerts}</div>
          <div class="kpi-subtext subtext-blue">
            <span>Lifetime District Audit History</span>
          </div>
        </div>
      </div>

      {/* Main Alert Log Card */}
      <section class="section-card margin-top-24">
        <div class="section-header table-header-flex">
          <div>
            <h2 class="section-title">District Alert Audit Log</h2>
            <p class="section-subtitle">Real-time cold chain temperature breaches and threshold warning events</p>
          </div>

          <div class="table-actions">
            <button class="btn btn-outline" onClick={handleExportCSV}>
              <Download size={16} />
              <span>Export CSV Log</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div class="alert-toolbar">
          <div class="filter-pills">
            <button 
              className={`filter-pill ${filterSeverity === 'all' ? 'active' : ''}`}
              onClick={() => setFilterSeverity('all')}
            >
              All ({alerts.length})
            </button>
            <button 
              className={`filter-pill filter-pill-breach ${filterSeverity === 'breach' ? 'active' : ''}`}
              onClick={() => setFilterSeverity('breach')}
            >
              Breaches ({alerts.filter(a => a.severity === 'Breach').length})
            </button>
            <button 
              className={`filter-pill filter-pill-warning ${filterSeverity === 'warning' ? 'active' : ''}`}
              onClick={() => setFilterSeverity('warning')}
            >
              Warnings ({alerts.filter(a => a.severity === 'Warning').length})
            </button>
            <button 
              className={`filter-pill ${filterSeverity === 'unresolved' ? 'active' : ''}`}
              onClick={() => setFilterSeverity('unresolved')}
            >
              Unresolved ({alerts.filter(a => a.status !== 'Resolved').length})
            </button>
            <button 
              className={`filter-pill filter-pill-resolved ${filterSeverity === 'resolved' ? 'active' : ''}`}
              onClick={() => setFilterSeverity('resolved')}
            >
              Resolved ({resolvedCount})
            </button>
          </div>

          <div class="search-box alert-search">
            <Search class="search-icon" />
            <input 
              type="text"
              placeholder="Search alert by device or facility..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Table of Alerts */}
        <div class="table-responsive">
          <table class="trips-table alert-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Device ID & Facility</th>
                <th>Alert Severity</th>
                <th>Recorded Temp</th>
                <th>Allowed Range</th>
                <th>Status</th>
                <th class="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                    No alert history records found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredAlerts.map(alert => {
                  const isBreach = alert.severity === 'Breach';
                  return (
                    <tr key={alert.id}>
                      <td><span class="timestamp-text">{alert.timestamp}</span></td>
                      <td>
                        <div>
                          <strong>{alert.hwName}</strong>
                          <div class="device-id">{alert.deviceId} ({alert.codeName})</div>
                        </div>
                      </td>
                      <td>
                        <span className={`status-pill ${isBreach ? 'breach' : 'warning'}`}>
                          <span class="pill-dot"></span>
                          {alert.severity}
                        </span>
                      </td>
                      <td>
                        <span className={`temp-val ${isBreach ? 'breach' : ''}`}>
                          {alert.temp}°C
                        </span>
                      </td>
                      <td><span class="range-text">2.0°C – 8.0°C</span></td>
                      <td>
                        <span className={`alert-status-badge status-${alert.status.toLowerCase()}`}>
                          {alert.status}
                        </span>
                      </td>
                      <td class="text-right">
                        <div class="action-btn-group">
                          {alert.status === 'Active' && (
                            <button 
                              class="btn btn-outline btn-sm" 
                              title="Acknowledge Alert"
                              onClick={() => onAcknowledgeAlert(alert.id)}
                            >
                              <Check size={14} />
                              Ack
                            </button>
                          )}
                          {alert.status !== 'Resolved' && (
                            <button 
                              class="btn btn-secondary btn-sm"
                              title="Mark as Resolved"
                              onClick={() => onResolveAlert(alert.id)}
                            >
                              Resolve
                            </button>
                          )}
                          <button 
                            class="btn btn-outline btn-sm"
                            title="Inspect Telemetry"
                            onClick={() => onSelectDevice(alert.deviceRef)}
                          >
                            <Eye size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
