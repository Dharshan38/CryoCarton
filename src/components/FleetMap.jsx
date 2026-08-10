import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function FleetMap({ 
  devices, 
  activeFilter, 
  setActiveFilter, 
  searchQuery, 
  onSelectDevice,
  isFullView = false
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  // Initialize and cleanup Leaflet map on mount/unmount
  useEffect(() => {
    if (!mapRef.current) return;

    // Destroy previous map instance if it exists
    if (mapInstanceRef.current) {
      try {
        mapInstanceRef.current.remove();
      } catch (e) {
        // ignore
      }
      mapInstanceRef.current = null;
    }

    // Reset Leaflet DOM container internal flag to prevent initialization errors
    if (mapRef.current._leaflet_id) {
      mapRef.current._leaflet_id = null;
    }

    const centralKigali = [-1.9500, 30.0750];
    const map = L.map(mapRef.current, {
      center: centralKigali,
      zoom: 13,
      zoomControl: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    mapInstanceRef.current = map;

    // ResizeObserver ensures Leaflet tiles immediately recalculate & stretch to 100% full container width
    const resizeObserver = new ResizeObserver(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    });

    if (mapRef.current) {
      resizeObserver.observe(mapRef.current);
    }

    // Staggered invalidateSize timeouts as fallback
    const t1 = setTimeout(() => {
      if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
    }, 100);

    const t2 = setTimeout(() => {
      if (mapInstanceRef.current) mapInstanceRef.current.invalidateSize();
    }, 400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (mapRef.current) {
        resizeObserver.unobserve(mapRef.current);
      }
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (e) {
          // ignore
        }
        mapInstanceRef.current = null;
      }
    };
  }, [isFullView]);

  // Update map markers when devices, filters, or search query change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(m => {
      try {
        map.removeLayer(m);
      } catch (e) {
        // ignore if layer already removed
      }
    });
    markersRef.current = {};

    devices.forEach(dev => {
      const matchesFilter = (activeFilter === 'all' || dev.status.toLowerCase() === activeFilter);
      const matchesSearch = (
        dev.hwName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dev.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dev.codeName.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (!matchesFilter || !matchesSearch) return;

      const isBreach = dev.status === 'Breach';
      const labelText = isBreach ? `${dev.codeName} (${dev.temp}°C)` : dev.codeName;

      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="marker-label ${isBreach ? 'breach' : ''}">${labelText}</div>
          <div class="marker-pin ${dev.status.toLowerCase()}"></div>
        `,
        iconSize: [80, 45],
        iconAnchor: [40, 40]
      });

      const marker = L.marker([dev.lat, dev.lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        onSelectDevice(dev);
      });

      markersRef.current[dev.id] = marker;
    });
  }, [devices, activeFilter, searchQuery, onSelectDevice]);

  const handleCenterOnDevice = (dev) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([dev.lat, dev.lng], 15, { animate: true });
    }
  };

  return (
    <section className={`section-card map-section ${isFullView ? 'full-view-map' : ''}`}>
      <div class="section-header">
        <div>
          <h2 class="section-title">{isFullView ? 'District Alert Map & GPS Telemetry' : 'Live Fleet Map'}</h2>
          {isFullView && (
            <p class="section-subtitle">Real-time GPS tracking map overlay for cold-chain carriers and health centers</p>
          )}
        </div>
        <div class="map-legend">
          <button 
            className={`legend-pill pill-all ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button 
            className={`legend-pill pill-stable ${activeFilter === 'stable' ? 'active' : ''}`}
            style={{ opacity: activeFilter === 'breach' ? 0.5 : 1 }}
            onClick={() => setActiveFilter(activeFilter === 'stable' ? 'all' : 'stable')}
          >
            <span class="legend-dot dot-stable"></span>
            <span>Stable</span>
          </button>

          <button 
            className={`legend-pill pill-breach ${activeFilter === 'breach' ? 'active' : ''}`}
            style={{ opacity: activeFilter === 'stable' ? 0.5 : 1 }}
            onClick={() => setActiveFilter(activeFilter === 'breach' ? 'all' : 'breach')}
          >
            <span class="legend-dot dot-breach"></span>
            <span>Breach</span>
          </button>
        </div>
      </div>

      <div className={`map-wrapper-flex ${isFullView ? 'has-sidebar' : ''}`}>
        <div className={`map-container-wrapper ${isFullView ? 'map-large' : ''}`}>
          <div ref={mapRef} id="fleet-map"></div>
        </div>

        {isFullView && (
          <div class="map-device-sidebar">
            <div class="sidebar-map-header">
              <h3>Pinned Hardware ({devices.length})</h3>
            </div>
            <div class="sidebar-device-list">
              {devices.map(dev => {
                const isBreach = dev.status === 'Breach';
                return (
                  <div 
                    key={dev.id} 
                    className={`map-dev-item ${isBreach ? 'dev-breach' : ''}`}
                    onClick={() => {
                      handleCenterOnDevice(dev);
                      onSelectDevice(dev);
                    }}
                  >
                    <div class="dev-item-top">
                      <strong class="dev-item-name">{dev.hwName}</strong>
                      <span className={`status-pill ${dev.status.toLowerCase()}`}>
                        {dev.temp}°C
                      </span>
                    </div>
                    <div class="dev-item-sub">
                      <span>{dev.id}</span> • <span>{dev.lastPing}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
