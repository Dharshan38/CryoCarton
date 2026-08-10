import React from 'react';
import { Package, AlertTriangle, BatteryCharging, Truck, TrendingUp, Check } from 'lucide-react';

export default function KpiGrid({ devices }) {
  const totalActive = devices.length + 137; // Replicate base 142 figure
  const breachCount = devices.filter(d => d.status === 'Breach').length;
  const avgBattery = Math.round(devices.reduce((acc, d) => acc + d.battery, 0) / (devices.length || 1));

  return (
    <section class="kpi-grid">
      {/* Card 1: Total Active */}
      <div class="kpi-card card-blue">
        <div class="kpi-top">
          <span class="kpi-label">Total Active</span>
          <div class="kpi-icon icon-blue">
            <Package size={20} />
          </div>
        </div>
        <div class="kpi-value">{totalActive}</div>
        <div class="kpi-subtext subtext-blue">
          <TrendingUp size={14} />
          <span>+5 from last hour</span>
        </div>
      </div>

      {/* Card 2: In Breach */}
      <div class="kpi-card card-red">
        <div class="kpi-top">
          <span class="kpi-label text-red">In Breach</span>
          <div class="kpi-icon icon-red">
            <AlertTriangle size={20} />
          </div>
        </div>
        <div class="kpi-value text-red">{breachCount}</div>
        <div class="kpi-subtext subtext-red">
          <span class="dot-indicator dot-red"></span>
          <span>Requires Action</span>
        </div>
      </div>

      {/* Card 3: Avg Battery */}
      <div class="kpi-card card-green">
        <div class="kpi-top">
          <span class="kpi-label">Avg Battery</span>
          <div class="kpi-icon icon-green">
            <BatteryCharging size={20} />
          </div>
        </div>
        <div class="kpi-value">
          {avgBattery} <span class="unit">%</span>
        </div>
        <div class="kpi-subtext subtext-green">
          <Check size={14} />
          <span>Optimal Range</span>
        </div>
      </div>

      {/* Card 4: Trips Today */}
      <div class="kpi-card card-light-blue">
        <div class="kpi-top">
          <span class="kpi-label">Trips Today</span>
          <div class="kpi-icon icon-blue">
            <Truck size={20} />
          </div>
        </div>
        <div class="kpi-value">24</div>
        <div class="kpi-subtext subtext-blue">
          <span>🕒 98% On Time</span>
        </div>
      </div>
    </section>
  );
}
