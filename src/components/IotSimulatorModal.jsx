import React, { useState, useEffect } from 'react';

export default function IotSimulatorModal({ isOpen, onClose, devices, onBroadcastPing }) {
  const [selectedId, setSelectedId] = useState('');
  const [tempInput, setTempInput] = useState('1.8');

  useEffect(() => {
    if (devices.length > 0 && !selectedId) {
      setSelectedId(devices[0].id);
    }
  }, [devices, selectedId]);

  if (!isOpen) return null;

  const currentDev = devices.find(d => d.id === selectedId) || devices[0] || {};
  const tempVal = parseFloat(tempInput);

  let calculatedStatus = 'Stable';
  if (tempVal < 2.0 || tempVal > 8.0) {
    calculatedStatus = 'Breach';
  } else if (tempVal < 2.5 || tempVal > 7.0) {
    calculatedStatus = 'Warning';
  }

  const jsonPayload = {
    device_id: currentDev.id,
    hw_name: currentDev.hwName,
    temperature: tempVal,
    battery: currentDev.battery,
    status: calculatedStatus,
    timestamp: new Date().toISOString()
  };

  const handleBroadcast = () => {
    onBroadcastPing(selectedId, tempVal);
    onClose();
  };

  return (
    <div className={`modal-backdrop ${isOpen ? 'active' : ''}`}>
      <div class="modal-dialog">
        <div class="modal-header">
          <h3 class="modal-title">⚡ IoT Telemetry Payload Simulator</h3>
          <button class="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div class="modal-body">
          <p class="sim-desc">
            Simulate an IoT sensor sending hardware pings (MQTT / REST JSON payload) to test live threshold breaches in real time.
          </p>

          <div class="form-group">
            <label htmlFor="sim-device">Select Hardware Device</label>
            <select 
              id="sim-device" 
              value={selectedId} 
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {devices.map(dev => (
                <option key={dev.id} value={dev.id}>
                  {dev.hwName} ({dev.id}) - Current: {dev.temp}°C
                </option>
              ))}
            </select>
          </div>

          <div class="form-group">
            <label htmlFor="sim-temp">Set Temperature (°C)</label>
            <div class="range-with-val">
              <input 
                id="sim-temp" 
                type="range" 
                min="-5" 
                max="15" 
                step="0.1" 
                value={tempInput}
                onChange={(e) => setTempInput(e.target.value)}
              />
              <span class="range-val-badge">{tempInput}°C</span>
            </div>
          </div>

          <div class="quick-preset-btns">
            <button 
              type="button" 
              class="preset-btn btn-trigger-breach"
              onClick={() => setTempInput('1.8')}
            >
              Trigger Cold Breach (1.8°C)
            </button>
            <button 
              type="button" 
              class="preset-btn btn-trigger-breach"
              onClick={() => setTempInput('9.4')}
            >
              Trigger Heat Breach (9.4°C)
            </button>
            <button 
              type="button" 
              class="preset-btn"
              onClick={() => setTempInput('4.5')}
            >
              Normalize Temp (4.5°C)
            </button>
          </div>

          <div class="payload-code-block">
            <div class="code-header">Simulated JSON Payload (Hardware IoT Sensor)</div>
            <pre>
              <code>{JSON.stringify(jsonPayload, null, 2)}</code>
            </pre>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" onClick={onClose}>Close</button>
          <button type="button" class="btn btn-primary" onClick={handleBroadcast}>Broadcast IoT Ping</button>
        </div>
      </div>
    </div>
  );
}
