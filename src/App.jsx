import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import KpiGrid from './components/KpiGrid';
import FleetMap from './components/FleetMap';
import TripsTable from './components/TripsTable';
import AlertHistoryView from './components/AlertHistoryView';
import FleetStatusView from './components/FleetStatusView';
import ReportsView from './components/ReportsView';
import AddDeviceModal from './components/AddDeviceModal';
import TelemetryModal from './components/TelemetryModal';
import IotSimulatorModal from './components/IotSimulatorModal';
import NotificationsModal from './components/NotificationsModal';
import SettingsModal from './components/SettingsModal';
import HelpCenterModal from './components/HelpCenterModal';

const INITIAL_DEVICES = [
  {
    id: 'CRT-9021',
    hwName: 'Kigali Central',
    codeName: 'HW-902',
    temp: 4.2,
    status: 'Stable',
    battery: 85,
    lastPing: 'Just now',
    lat: -1.9380,
    lng: 30.0610,
    tempHistory: [4.1, 4.3, 4.2, 4.0, 4.1, 4.2, 4.4, 4.2]
  },
  {
    id: 'CRT-4118',
    hwName: 'Northern District',
    codeName: 'HW-411',
    temp: 1.8,
    status: 'Breach',
    battery: 64,
    lastPing: '2 mins ago',
    lat: -1.9560,
    lng: 30.1150,
    tempHistory: [3.8, 3.2, 2.5, 2.1, 1.9, 1.8, 1.8, 1.8]
  },
  {
    id: 'CRT-1055',
    hwName: 'Eastern Clinic',
    codeName: 'HW-105',
    temp: 5.1,
    status: 'Stable',
    battery: 92,
    lastPing: '5 mins ago',
    lat: -1.9540,
    lng: 30.0880,
    tempHistory: [5.0, 4.9, 5.2, 5.1, 5.0, 5.1, 5.3, 5.1]
  },
  {
    id: 'CRT-8820',
    hwName: 'Southern Post',
    codeName: 'HW-882',
    temp: 6.5,
    status: 'Warning',
    battery: 48,
    lastPing: '12 mins ago',
    lat: -1.9750,
    lng: 30.0450,
    tempHistory: [5.8, 6.0, 6.2, 6.3, 6.4, 6.5, 6.5, 6.5]
  },
  {
    id: 'CRT-3044',
    hwName: 'Western Hub',
    codeName: 'HW-304',
    temp: 3.9,
    status: 'Stable',
    battery: 88,
    lastPing: '8 mins ago',
    lat: -1.9280,
    lng: 30.0320,
    tempHistory: [4.0, 4.1, 3.9, 3.8, 3.9, 3.9, 4.0, 3.9]
  }
];

const INITIAL_ALERTS = [
  {
    id: 'ALT-101',
    timestamp: 'Today, 11:15 AM',
    deviceId: 'CRT-4118',
    hwName: 'Northern District',
    codeName: 'HW-411',
    severity: 'Breach',
    temp: 1.8,
    status: 'Active',
    deviceRef: INITIAL_DEVICES[1]
  },
  {
    id: 'ALT-102',
    timestamp: 'Today, 11:08 AM',
    deviceId: 'CRT-8820',
    hwName: 'Southern Post',
    codeName: 'HW-882',
    severity: 'Warning',
    temp: 6.5,
    status: 'Acknowledged',
    deviceRef: INITIAL_DEVICES[3]
  },
  {
    id: 'ALT-103',
    timestamp: 'Today, 09:42 AM',
    deviceId: 'CRT-9021',
    hwName: 'Kigali Central',
    codeName: 'HW-902',
    severity: 'Breach',
    temp: 8.4,
    status: 'Resolved',
    deviceRef: INITIAL_DEVICES[0]
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    title: 'Temperature Breach Alert',
    message: 'CRT-4118 (Northern District) recorded critical temperature of 1.8°C below 2.0°C threshold.',
    time: '2 mins ago',
    type: 'breach',
    read: false
  },
  {
    id: 'NOTIF-2',
    title: 'Threshold Warning Deviation',
    message: 'CRT-8820 (Southern Post) temp rose to 6.5°C approaching 7.0°C warning boundary.',
    time: '12 mins ago',
    type: 'warning',
    read: false
  },
  {
    id: 'NOTIF-3',
    title: 'Hardware Telemetry Sync',
    message: 'Kigali Central Health Office hardware cluster HW-902 completed successful audit ping.',
    time: '1 hour ago',
    type: 'info',
    read: true
  }
];

const INITIAL_SETTINGS = {
  minTemp: 2.0,
  maxTemp: 8.0,
  pingInterval: 4,
  districtName: 'Kigali Central District Health Office',
  smsAlerts: true,
  emailAlerts: true,
  officerContact: 'officer@health.gov.rw',
  mapTheme: 'light'
};

export default function App() {
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);

  const [activeNav, setActiveNav] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [livePings, setLivePings] = useState(true);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTelemetryDev, setSelectedTelemetryDev] = useState(null);
  const [isSimModalOpen, setIsSimModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState([]);

  const addToast = (msg, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Live telemetry ping simulation interval
  useEffect(() => {
    if (!livePings) return;

    const interval = setInterval(() => {
      setDevices(prev => {
        const next = [...prev];
        const randomIdx = Math.floor(Math.random() * next.length);
        const target = { ...next[randomIdx] };

        // Small drift +- 0.1°C
        const delta = (Math.random() - 0.5) * 0.2;
        target.temp = Math.round((target.temp + delta) * 10) / 10;
        target.lastPing = 'Just now';

        next[randomIdx] = target;
        return next;
      });
    }, (settings.pingInterval || 4) * 1000);

    return () => clearInterval(interval);
  }, [livePings, settings.pingInterval]);

  const handleAddDevice = (newDevData) => {
    const codeName = `HW-${Math.floor(100 + Math.random() * 899)}`;
    const lat = -1.9400 + (Math.random() - 0.5) * 0.08;
    const lng = 30.0600 + (Math.random() - 0.5) * 0.08;

    const newDev = {
      ...newDevData,
      codeName,
      lastPing: 'Just now',
      lat,
      lng,
      tempHistory: [newDevData.temp, newDevData.temp, newDevData.temp]
    };

    setDevices(prev => [newDev, ...prev]);

    // Push notification
    setNotifications(prev => [
      {
        id: `NOTIF-${Date.now()}`,
        title: 'New Hardware Device Added',
        message: `Hardware device ${newDev.hwName} (${newDev.id}) registered to district logistics.`,
        time: 'Just now',
        type: 'info',
        read: false
      },
      ...prev
    ]);

    addToast(`Added device ${newDev.hwName} (${newDev.id})`, 'success');
  };

  const handleBroadcastPing = (devId, newTemp) => {
    let targetDev = null;

    setDevices(prev => prev.map(d => {
      if (d.id !== devId) return d;

      let status = 'Stable';
      if (newTemp < settings.minTemp || newTemp > settings.maxTemp) {
        status = 'Breach';
      } else if (newTemp < settings.minTemp + 0.5 || newTemp > settings.maxTemp - 1.0) {
        status = 'Warning';
      }

      const updatedHistory = [...(d.tempHistory || []), newTemp];
      if (updatedHistory.length > 8) updatedHistory.shift();

      targetDev = {
        ...d,
        temp: newTemp,
        status,
        lastPing: 'Just now',
        tempHistory: updatedHistory
      };

      return targetDev;
    }));

    if (newTemp < settings.minTemp || newTemp > settings.maxTemp || newTemp < settings.minTemp + 0.5 || newTemp > settings.maxTemp - 1.0) {
      const severity = (newTemp < settings.minTemp || newTemp > settings.maxTemp) ? 'Breach' : 'Warning';
      
      const newAlert = {
        id: `ALT-${Math.floor(100 + Math.random() * 899)}`,
        timestamp: 'Just now',
        deviceId: devId,
        hwName: targetDev ? targetDev.hwName : 'Carrier Device',
        codeName: targetDev ? targetDev.codeName : devId,
        severity,
        temp: newTemp,
        status: 'Active',
        deviceRef: targetDev || { id: devId, hwName: 'Carrier Device', temp: newTemp, status: severity }
      };

      setAlerts(prev => [newAlert, ...prev]);

      // Add Notification
      setNotifications(prev => [
        {
          id: `NOTIF-${Date.now()}`,
          title: `${severity} Incident Logged`,
          message: `Device ${devId} recorded ${newTemp}°C outside nominal range (${settings.minTemp}°C - ${settings.maxTemp}°C).`,
          time: 'Just now',
          type: severity.toLowerCase(),
          read: false
        },
        ...prev
      ]);

      if (severity === 'Breach') {
        addToast(`⚠️ BREACH ALERT: Device ${devId} recorded ${newTemp}°C!`, 'breach');
      } else {
        addToast(`⚠️ WARNING: Device ${devId} recorded threshold deviation (${newTemp}°C)`, 'info');
      }
    } else {
      addToast(`Broadcast ping received: ${devId} -> ${newTemp}°C`, 'success');
    }
  };

  const handleAcknowledgeAlert = (alertId) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'Acknowledged' } : a));
    addToast(`Alert ${alertId} acknowledged`, 'success');
  };

  const handleResolveAlert = (alertId) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, status: 'Resolved' } : a));
    addToast(`Alert ${alertId} marked as resolved`, 'success');
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('All notifications marked as read', 'success');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    addToast('Notification center cleared', 'info');
  };

  const breachCount = devices.filter(d => d.status === 'Breach').length;
  const unreadNotifCount = notifications.filter(n => !n.read).length;

  return (
    <div class="app-layout">
      <Sidebar 
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        breachCount={breachCount}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenHelpModal={() => setIsHelpOpen(true)}
      />

      <main class="main-container">
        <TopHeader 
          activeTab={activeNav}
          setActiveTab={setActiveNav}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          livePings={livePings}
          setLivePings={setLivePings}
          unreadNotifCount={unreadNotifCount}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onShowToast={addToast}
        />

        <div class="content-body">
          {/* Overview Dashboard View */}
          {activeNav === 'overview' && (
            <>
              <KpiGrid devices={devices} />

              <FleetMap 
                devices={devices}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                searchQuery={searchQuery}
                onSelectDevice={(dev) => setSelectedTelemetryDev(dev)}
              />

              <TripsTable 
                devices={devices}
                activeFilter={activeFilter}
                searchQuery={searchQuery}
                onOpenSimModal={() => setIsSimModalOpen(true)}
                onSelectDevice={(dev) => setSelectedTelemetryDev(dev)}
                onFocusMap={(dev) => {
                  addToast(`Focused on ${dev.hwName}`);
                  setSelectedTelemetryDev(dev);
                }}
              />
            </>
          )}

          {/* Alert Map / Live Map View */}
          {activeNav === 'map' && (
            <FleetMap 
              devices={devices}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              searchQuery={searchQuery}
              onSelectDevice={(dev) => setSelectedTelemetryDev(dev)}
              isFullView={true}
            />
          )}

          {/* Fleet Status View */}
          {activeNav === 'fleet' && (
            <FleetStatusView 
              devices={devices}
              onSelectDevice={(dev) => setSelectedTelemetryDev(dev)}
              onFocusMap={(dev) => {
                setActiveNav('map');
                addToast(`Navigated to Map for ${dev.hwName}`);
              }}
              onOpenSimModal={() => setIsSimModalOpen(true)}
              onShowToast={addToast}
            />
          )}

          {/* Alert History View */}
          {activeNav === 'alerts' && (
            <AlertHistoryView 
              alerts={alerts}
              onAcknowledgeAlert={handleAcknowledgeAlert}
              onResolveAlert={handleResolveAlert}
              onSelectDevice={(dev) => setSelectedTelemetryDev(dev)}
              onShowToast={addToast}
            />
          )}

          {/* Reports & Compliance View */}
          {activeNav === 'reports' && (
            <ReportsView 
              devices={devices}
              alerts={alerts}
              onShowToast={addToast}
            />
          )}
        </div>
      </main>

      {/* Modals */}
      <AddDeviceModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddDevice={handleAddDevice}
      />

      <TelemetryModal 
        device={selectedTelemetryDev}
        onClose={() => setSelectedTelemetryDev(null)}
      />

      <IotSimulatorModal 
        isOpen={isSimModalOpen}
        onClose={() => setIsSimModalOpen(false)}
        devices={devices}
        onBroadcastPing={handleBroadcastPing}
      />

      <NotificationsModal 
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
        onClearNotifications={handleClearNotifications}
        onSelectNotification={(notif) => {
          setIsNotificationsOpen(false);
          setActiveNav('alerts');
          addToast(`Navigated to Alert Center from notification`, 'info');
        }}
      />

      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSaveSettings={(newSettings) => setSettings(newSettings)}
        onShowToast={addToast}
      />

      <HelpCenterModal 
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      {/* Toast Notifications */}
      <div id="toast-container">
        {toasts.map(t => (
          <div 
            key={t.id} 
            className={`toast ${t.type === 'breach' ? 'toast-breach' : t.type === 'success' ? 'toast-success' : ''}`}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}
