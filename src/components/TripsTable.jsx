import React from 'react';
import { Cpu } from 'lucide-react';

export default function TripsTable({ 
  devices, 
  activeFilter, 
  searchQuery, 
  onOpenSimModal, 
  onSelectDevice, 
  onFocusMap 
}) {
  const filtered = devices.filter(dev => {
    const matchesFilter = (activeFilter === 'all' || dev.status.toLowerCase() === activeFilter);
    const matchesSearch = (
      dev.hwName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dev.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dev.codeName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesFilter && matchesSearch;
  });

  return (
    <section class="section-card table-section">
      <div class="section-header table-header-flex">
        <h2 class="section-title">Ongoing Trips Overview</h2>
        <div class="table-actions">
          <button class="btn btn-outline" onClick={onOpenSimModal}>
            <Cpu size={16} />
            <span>IoT Telemetry Simulator</span>
          </button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="trips-table">
          <thead>
            <tr>
              <th>HW Name</th>
              <th>Device ID</th>
              <th>Current Temp</th>
              <th>Status</th>
              <th>Last Ping</th>
              <th class="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
                  No devices match current search or filter.
                </td>
              </tr>
            ) : (
              filtered.map(dev => {
                const isBreach = dev.status === 'Breach';
                return (
                  <tr key={dev.id} onClick={() => onFocusMap(dev)}>
                    <td><strong>{dev.hwName}</strong></td>
                    <td><span class="device-id">{dev.id}</span></td>
                    <td>
                      <span className={`temp-val ${isBreach ? 'breach' : ''}`}>
                        {dev.temp}°C
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill ${dev.status.toLowerCase()}`}>
                        <span class="pill-dot"></span>
                        {dev.status}
                      </span>
                    </td>
                    <td>{dev.lastPing}</td>
                    <td class="text-right">
                      <button 
                        class="btn btn-outline btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectDevice(dev);
                        }}
                      >
                        Telemetry
                      </button>
                      <button 
                        class="btn btn-outline btn-sm"
                        style={{ marginLeft: '6px' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onFocusMap(dev);
                        }}
                      >
                        Locate
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
