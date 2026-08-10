import React from 'react';
import { LayoutGrid, Map, Radio, AlertTriangle, FileText, Plus, HelpCircle } from 'lucide-react';

export default function Sidebar({ activeNav, setActiveNav, breachCount, onOpenAddModal, onOpenHelpModal }) {
  return (
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="brand-logo">
          <div class="logo-text">CryoCarton</div>
          <div class="logo-subtext">District Health Office</div>
        </div>
      </div>

      <nav class="sidebar-nav">
        <button 
          className={`nav-item ${activeNav === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveNav('overview')}
        >
          <LayoutGrid class="nav-icon" />
          <span>Overview</span>
        </button>

        <button 
          className={`nav-item ${activeNav === 'map' ? 'active' : ''}`}
          onClick={() => setActiveNav('map')}
        >
          <Map class="nav-icon" />
          <span>Live Map</span>
        </button>

        <button 
          className={`nav-item ${activeNav === 'fleet' ? 'active' : ''}`}
          onClick={() => setActiveNav('fleet')}
        >
          <Radio class="nav-icon" />
          <span>Fleet Status</span>
        </button>

        <button 
          className={`nav-item ${activeNav === 'alerts' ? 'active' : ''}`}
          onClick={() => setActiveNav('alerts')}
        >
          <AlertTriangle class="nav-icon" />
          <span>Alert History</span>
          {breachCount > 0 && (
            <span class="nav-badge">{breachCount}</span>
          )}
        </button>

        <button 
          className={`nav-item ${activeNav === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveNav('reports')}
        >
          <FileText class="nav-icon" />
          <span>Reports</span>
        </button>
      </nav>

      <div class="sidebar-footer">
        <button class="btn btn-primary btn-add-device" onClick={onOpenAddModal}>
          <Plus size={18} strokeWidth={2.5} />
          <span>Add Device</span>
        </button>
        <div class="sidebar-divider"></div>
        <button className="nav-item nav-item-secondary" onClick={onOpenHelpModal}>
          <HelpCircle class="nav-icon" />
          <span>Help Center</span>
        </button>
      </div>
    </aside>
  );
}
