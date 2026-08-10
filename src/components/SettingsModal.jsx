import React, { useState } from 'react';
import { Settings, Shield, Sliders, Bell, Save } from 'lucide-react';

export default function SettingsModal({ isOpen, onClose, settings, onSaveSettings, onShowToast }) {
  const [formData, setFormData] = useState({
    minTemp: settings?.minTemp || 2.0,
    maxTemp: settings?.maxTemp || 8.0,
    pingInterval: settings?.pingInterval || 4,
    districtName: settings?.districtName || 'Kigali Central District Health Office',
    smsAlerts: settings?.smsAlerts ?? true,
    emailAlerts: settings?.emailAlerts ?? true,
    officerContact: settings?.officerContact || 'officer@health.gov.rw',
    mapTheme: settings?.mapTheme || 'light'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(formData);
    onShowToast('System settings saved successfully!', 'success');
    onClose();
  };

  return (
    <div className={`modal-backdrop ${isOpen ? 'active' : ''}`}>
      <div class="modal-dialog modal-lg">
        <form onSubmit={handleSubmit}>
          <div class="modal-header">
            <div class="flex-gap-12">
              <Settings size={20} class="icon-blue" />
              <div>
                <h3 class="modal-title">System Settings & Thresholds</h3>
                <div class="modal-subtitle">Configure district health parameters and IoT thresholds</div>
              </div>
            </div>
            <button type="button" class="modal-close" onClick={onClose}>&times;</button>
          </div>

          <div class="modal-body" style={{ maxHeight: '450px', overflowY: 'auto' }}>
            {/* Section 1: Temperature Thresholds */}
            <div class="settings-group">
              <h4 class="settings-section-title">
                <Shield size={16} />
                <span>Cold-Chain Threshold Rules (WHO Standard)</span>
              </h4>
              <div class="form-row margin-top-12">
                <div class="form-group">
                  <label htmlFor="minTemp">Minimum Safe Temp (°C)</label>
                  <input 
                    id="minTemp" 
                    type="number" 
                    step="0.1" 
                    value={formData.minTemp}
                    onChange={(e) => setFormData({ ...formData, minTemp: parseFloat(e.target.value) })}
                    required
                  />
                </div>
                <div class="form-group">
                  <label htmlFor="maxTemp">Maximum Safe Temp (°C)</label>
                  <input 
                    id="maxTemp" 
                    type="number" 
                    step="0.1" 
                    value={formData.maxTemp}
                    onChange={(e) => setFormData({ ...formData, maxTemp: parseFloat(e.target.value) })}
                    required
                  />
                </div>
              </div>
            </div>

            <div class="sidebar-divider margin-v-16"></div>

            {/* Section 2: Telemetry & Simulation */}
            <div class="settings-group">
              <h4 class="settings-section-title">
                <Sliders size={16} />
                <span>IoT Telemetry & Simulation Parameters</span>
              </h4>
              <div class="form-row margin-top-12">
                <div class="form-group">
                  <label htmlFor="pingInterval">Simulation Ping Interval (sec)</label>
                  <input 
                    id="pingInterval" 
                    type="number" 
                    min="1" 
                    max="60"
                    value={formData.pingInterval}
                    onChange={(e) => setFormData({ ...formData, pingInterval: parseInt(e.target.value) })}
                    required
                  />
                </div>
                <div class="form-group">
                  <label htmlFor="mapTheme">Map Tiles Theme</label>
                  <select 
                    id="mapTheme"
                    value={formData.mapTheme}
                    onChange={(e) => setFormData({ ...formData, mapTheme: e.target.value })}
                  >
                    <option value="light">Carto Light (Default)</option>
                    <option value="dark">Carto Dark Voyager</option>
                    <option value="osm">OpenStreetMap Standard</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="sidebar-divider margin-v-16"></div>

            {/* Section 3: District Health Office Contacts & Alerts */}
            <div class="settings-group">
              <h4 class="settings-section-title">
                <Bell size={16} />
                <span>District Administration & Breach Alerts</span>
              </h4>
              <div class="form-group margin-top-12">
                <label htmlFor="districtName">District Office Name</label>
                <input 
                  id="districtName" 
                  type="text" 
                  value={formData.districtName}
                  onChange={(e) => setFormData({ ...formData, districtName: e.target.value })}
                  required
                />
              </div>

              <div class="form-group margin-top-12">
                <label htmlFor="officerContact">Emergency Contact Email</label>
                <input 
                  id="officerContact" 
                  type="email" 
                  value={formData.officerContact}
                  onChange={(e) => setFormData({ ...formData, officerContact: e.target.value })}
                  required
                />
              </div>

              <div class="checkbox-group-flex margin-top-12">
                <label class="checkbox-label">
                  <input 
                    type="checkbox" 
                    checked={formData.smsAlerts}
                    onChange={(e) => setFormData({ ...formData, smsAlerts: e.target.checked })}
                  />
                  <span>Send SMS notifications to duty officer on Temperature Breach</span>
                </label>

                <label class="checkbox-label margin-top-6">
                  <input 
                    type="checkbox" 
                    checked={formData.emailAlerts}
                    onChange={(e) => setFormData({ ...formData, emailAlerts: e.target.checked })}
                  />
                  <span>Send daily cold-chain compliance report summary via email</span>
                </label>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" class="btn btn-primary">
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
