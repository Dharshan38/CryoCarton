import React, { useState } from 'react';

export default function AddDeviceModal({ isOpen, onClose, onAddDevice }) {
  const [hwName, setHwName] = useState('');
  const [deviceId, setDeviceId] = useState('');
  const [initialTemp, setInitialTemp] = useState('4.5');
  const [status, setStatus] = useState('Stable');
  const [battery, setBattery] = useState('95');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddDevice({
      hwName,
      id: deviceId,
      temp: parseFloat(initialTemp),
      status,
      battery: parseInt(battery, 10)
    });
    setHwName('');
    setDeviceId('');
    onClose();
  };

  return (
    <div className={`modal-backdrop ${isOpen ? 'active' : ''}`}>
      <div class="modal-dialog">
        <div class="modal-header">
          <h3 class="modal-title">Register New Cold Chain Device</h3>
          <button class="modal-close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div class="modal-body">
            <div class="form-group">
              <label htmlFor="hw-name">HW Location / Name</label>
              <input 
                id="hw-name" 
                type="text" 
                required 
                placeholder="e.g. Western Hub" 
                value={hwName}
                onChange={(e) => setHwName(e.target.value)}
              />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label htmlFor="dev-id">Device ID</label>
                <input 
                  id="dev-id" 
                  type="text" 
                  required 
                  placeholder="e.g. CRT-5022" 
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                />
              </div>
              <div class="form-group">
                <label htmlFor="init-temp">Initial Temp (°C)</label>
                <input 
                  id="init-temp" 
                  type="number" 
                  step="0.1" 
                  required 
                  value={initialTemp}
                  onChange={(e) => setInitialTemp(e.target.value)}
                />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label htmlFor="dev-status">Status</label>
                <select id="dev-status" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="Stable">Stable (2.0°C - 8.0°C)</option>
                  <option value="Breach">Breach (&lt; 2.0°C or &gt; 8.0°C)</option>
                  <option value="Warning">Warning (Near boundary)</option>
                </select>
              </div>
              <div class="form-group">
                <label htmlFor="dev-battery">Battery (%)</label>
                <input 
                  id="dev-battery" 
                  type="number" 
                  min="1" 
                  max="100" 
                  value={battery}
                  onChange={(e) => setBattery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" class="btn btn-primary">Add Device</button>
          </div>
        </form>
      </div>
    </div>
  );
}
