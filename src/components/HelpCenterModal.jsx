import React from 'react';
import { HelpCircle, BookOpen, ShieldCheck, Mail, ExternalLink } from 'lucide-react';

export default function HelpCenterModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className={`modal-backdrop ${isOpen ? 'active' : ''}`}>
      <div class="modal-dialog modal-lg">
        <div class="modal-header">
          <div class="flex-gap-12">
            <HelpCircle size={20} class="icon-blue" />
            <div>
              <h3 class="modal-title">Help Center & User Documentation</h3>
              <div class="modal-subtitle">District Health Office CryoCarton Telemetry Guide</div>
            </div>
          </div>
          <button class="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div class="modal-body" style={{ maxHeight: '420px', overflowY: 'auto' }}>
          <div class="help-section">
            <h4 class="settings-section-title">
              <BookOpen size={16} />
              <span>Cold Chain Standard Operating Procedures</span>
            </h4>
            <ul class="help-list">
              <li><strong>Nominal Range:</strong> Vaccine carriers must maintain temperatures between <strong>+2.0°C and +8.0°C</strong> at all times.</li>
              <li><strong>Breach Protocols:</strong> If a carrier drops below 2.0°C or rises above 8.0°C, a <em>Breach Alert</em> is logged immediately. Inspect the unit physical seal and ice pack placement.</li>
              <li><strong>IoT Telemetry:</strong> Hardware ping telemetry updates every 4 seconds when Live Pings are enabled.</li>
            </ul>
          </div>

          <div class="sidebar-divider margin-v-16"></div>

          <div class="help-section">
            <h4 class="settings-section-title">
              <ShieldCheck size={16} />
              <span>System Features & Quick Actions</span>
            </h4>
            <ul class="help-list">
              <li><strong>IoT Simulator:</strong> Use the ⚡ IoT Telemetry Payload Simulator to test temperature breach triggers on demand.</li>
              <li><strong>CSV Audit Logs:</strong> Export complete district alert logs and facility compliance reports from the Alert History and Reports sections.</li>
              <li><strong>Live Map:</strong> Pinned markers indicate carrier status. Clicking a marker reveals telemetry stats.</li>
            </ul>
          </div>

          <div class="sidebar-divider margin-v-16"></div>

          <div class="help-section">
            <h4 class="settings-section-title">
              <Mail size={16} />
              <span>Technical Support & District Hotline</span>
            </h4>
            <p class="text-secondary text-sm">
              For urgent hardware replacement or sensor calibration issues, contact the District Health Logistics Helpdesk:
            </p>
            <div class="help-contact-box">
              <span>📞 Hotline: <strong>+250 788 000 911</strong></span>
              <span>✉️ Email: <strong>support@cryocarton-health.gov.rw</strong></span>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-primary" onClick={onClose}>Close Help Center</button>
        </div>
      </div>
    </div>
  );
}
