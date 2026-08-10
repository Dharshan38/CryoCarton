import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

export default function TopHeader({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  setSearchQuery, 
  livePings, 
  setLivePings,
  unreadNotifCount = 0,
  onOpenNotifications,
  onOpenSettings,
  onShowToast 
}) {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'map', label: 'Alert Map' },
    { id: 'fleet', label: 'Fleet Status' },
    { id: 'alerts', label: 'Alert History' },
    { id: 'reports', label: 'Reports' }
  ];

  return (
    <header class="top-header">
      <div class="tab-navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              onShowToast(`Switched view to ${tab.label}`);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div class="header-controls">
        <div class="search-box">
          <Search class="search-icon" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search devices..."
            aria-label="Search devices"
          />
        </div>

        <div 
          className="telemetry-live-badge" 
          style={{ opacity: livePings ? 1 : 0.5 }}
          onClick={() => {
            setLivePings(!livePings);
            onShowToast(livePings ? 'Live telemetry paused' : 'Live telemetry simulation active');
          }}
          title="Toggle live telemetry simulation"
        >
          <span class="live-dot"></span>
          <span class="live-text">Live Pings</span>
        </div>

        <div class="icon-actions">
          <button 
            class="icon-btn" 
            title="View Notifications" 
            onClick={onOpenNotifications}
          >
            <Bell size={18} />
            {unreadNotifCount > 0 && (
              <span class="notification-badge-count">{unreadNotifCount}</span>
            )}
          </button>

          <button 
            class="icon-btn" 
            title="Settings" 
            onClick={onOpenSettings}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
