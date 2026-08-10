import React, { useState } from 'react';
import { Radio, Battery, MapPin, Cpu, Search, Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function FleetStatusView({ 
  devices, 
  onSelectDevice, 
  onFocusMap, 
  onOpenSimModal,
  onShowToast
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDevices = devices.filter(dev => {
    const matchesFilter = (
      activeFilter === 'all' ||
      (activeFilter === 'stable' && dev.status === 'Stable') ||
      (activeFilter === 'breach' && dev.status === 'Breach') ||
      (activeFilter === 'warning' && dev.status === 'Warning') ||
      (activeFilter === 'low_battery' && dev.battery < 50)
    );

    const matchesSearch = (
      dev.hwName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dev.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dev.codeName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return matchesFilter && matchesSearch;
  });

  const totalUnits = devices.length;
  const stableUnits = devices.filter(d => d.status === 'Stable').length;
  const breachUnits = devices.filter(d => d.status === 'Breach').length;
  const warningUnits = devices.filter(d => d.status === 'Warning').length;
  const avgBattery = Math.round(devices.reduce((acc, d) => acc + d.battery, 0) / (totalUnits || 1));

  return (
    <div class="fleet-status-container">
      {/* Fleet Overview KPI Grid */}
      <div class="kpi-grid">
        <div class="kpi-card card-blue">
          <div class="kpi-top">
            <span class="kpi-label">Active Fleet Units</span>
            <div class="kpi-icon icon-blue">
              <Radio size={20} />
            </div>
          </div>
          <div class="kpi-value">{totalUnits}</div>
          <div class="kpi-subtext subtext-blue">
            <Activity size={14} />
            <span>100% Telemetry Online</span>
          </div>
        </div>

        <div class="kpi-card card-green">
          <div class="kpi-top">
            <span class="kpi-label">Stable Cold-Chain</span>
            <div class="kpi-icon icon-green">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div class="kpi-value">{stableUnits}</div>
          <div class="kpi-subtext subtext-green">
            <span>2.0°C – 8.0°C Nominal Range</span>
          </div>
        </div>

        <div class="kpi-card card-red">
          <div class="kpi-top">
            <span class="kpi-label text-red">Breach Excursions</span>
            <div class="kpi-icon icon-red">
              <ShieldAlert size={20} />
            </div>
          </div>
          <div class="kpi-value text-red">{breachUnits}</div>
          <div class="kpi-subtext subtext-red">
            <span class="dot-indicator dot-red"></span>
            <span>Temperature Out of Bounds</span>
          </div>
        </div>

        <div class="kpi-card card-light-blue">
          <div class="kpi-top">
            <span class="kpi-label">Fleet Battery Health</span>
            <div class="kpi-icon icon-blue">
              <Battery size={20} />
            </div>
          </div>
          <div class="kpi-value">{avgBattery}<span class="unit">%</span></div>
          <div class="kpi-subtext subtext-blue">
            <span>Optimal System Power</span>
          </div>
        </div>
      </div>

      {/* Main Fleet Section */}
      <section class="section-card margin-top-24">
        <div class="section-header table-header-flex">
          <div>
            <h2 class="section-title">Fleet Device Hardware Status</h2>
            <p class="section-subtitle">Real-time telemetry, battery reserves, location coordinates, and temperature stability</p>
          </div>

          <div class="table-actions">
            <button class="btn btn-outline" onClick={onOpenSimModal}>
              <Cpu size={16} />
              <span>IoT Telemetry Simulator</span>
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div class="alert-toolbar">
          <div class="filter-pills">
            <button 
              className={`filter-pill ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Units ({totalUnits})
            </button>
            <button 
              className={`filter-pill filter-pill-stable ${activeFilter === 'stable' ? 'active' : ''}`}
              onClick={() => setActiveFilter('stable')}
            >
              Stable ({stableUnits})
            </button>
            <button 
              className={`filter-pill filter-pill-breach ${activeFilter === 'breach' ? 'active' : ''}`}
              onClick={() => setActiveFilter('breach')}
            >
              Breach ({breachUnits})
            </button>
            <button 
              className={`filter-pill filter-pill-warning ${activeFilter === 'warning' ? 'active' : ''}`}
              onClick={() => setActiveFilter('warning')}
            >
              Warning ({warningUnits})
            </button>
            <button 
              className={`filter-pill ${activeFilter === 'low_battery' ? 'active' : ''}`}
              onClick={() => setActiveFilter('low_battery')}
            >
              Battery &lt; 50% ({devices.filter(d => d.battery < 50).length})
            </button>
          </div>

          <div class="search-box alert-search">
            <Search class="search-icon" />
            <input 
              type="text"
              placeholder="Search fleet devices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Grid of Fleet Cards */}
        <div class="fleet-grid">
          {filteredDevices.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              No fleet hardware devices match the current filter.
            </div>
          ) : (
            filteredDevices.map(dev => {
              const isBreach = dev.status === 'Breach';
              const isWarning = dev.status === 'Warning';
              return (
                <div key={dev.id} className={`fleet-card ${isBreach ? 'card-border-breach' : isWarning ? 'card-border-warning' : ''}`}>
                  <div class="fleet-card-header">
                    <div>
                      <h3 class="fleet-device-name">{dev.hwName}</h3>
                      <div class="fleet-device-sub">
                        <span class="device-id">{dev.id}</span> • <span>{dev.codeName}</span>
                      </div>
                    </div>
                    <span className={`status-pill ${dev.status.toLowerCase()}`}>
                      <span class="pill-dot"></span>
                      {dev.status}
                    </span>
                  </div>

                  <div class="fleet-card-metrics">
                    <div class="metric-item">
                      <span class="metric-label">Current Temp</span>
                      <span className={`metric-value ${isBreach ? 'text-red' : ''}`}>
                        {dev.temp}°C
                      </span>
                    </div>

                    <div class="metric-item">
                      <span class="metric-label">Battery Level</span>
                      <div class="battery-flex">
                        <Battery size={16} color={dev.battery < 50 ? '#D93025' : '#1e8e3e'} />
                        <span class="metric-value-sm">{dev.battery}%</span>
                      </div>
                    </div>

                    <div class="metric-item">
                      <span class="metric-label">GPS Coordinates</span>
                      <span class="metric-value-sm text-mono">
                        {dev.lat.toFixed(4)}, {dev.lng.toFixed(4)}
                      </span>
                    </div>

                    <div class="metric-item">
                      <span class="metric-label">Last Ping</span>
                      <span class="metric-value-sm">{dev.lastPing}</span>
                    </div>
                  </div>

                  {/* Temp sparkline / recent history indicator */}
                  <div class="sparkline-section">
                    <span class="sparkline-label">Recent Temp Trend (°C):</span>
                    <div class="sparkline-pills">
                      {(dev.tempHistory || []).map((t, idx) => (
                        <span 
                          key={idx} 
                          className={`spark-chip ${t < 2.0 || t > 8.0 ? 'chip-breach' : t < 2.5 || t > 7.0 ? 'chip-warning' : 'chip-stable'}`}
                        >
                          {t}°C
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div class="fleet-card-actions">
                    <button 
                      class="btn btn-outline btn-sm flex-1"
                      onClick={() => onSelectDevice(dev)}
                    >
                      <Activity size={14} />
                      Telemetry
                    </button>
                    <button 
                      class="btn btn-secondary btn-sm flex-1"
                      onClick={() => onFocusMap(dev)}
                    >
                      <MapPin size={14} />
                      Locate Map
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
