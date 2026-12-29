'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

interface CoverageLocation {
  city: string;
  region: string;
  lat: number;
  lng: number;
}

const COVERAGE_LOCATIONS: CoverageLocation[] = [
  { city: 'Banda Aceh', region: 'Aceh', lat: 5.5483, lng: 95.3238 },
  { city: 'Medan', region: 'Sumatera Utara', lat: 3.5952, lng: 98.6722 },
  { city: 'Padang', region: 'Sumatera Barat', lat: -0.9471, lng: 100.4172 },
  { city: 'Pekanbaru', region: 'Riau', lat: 0.5071, lng: 101.4478 },
  { city: 'Palembang', region: 'Sumatera Selatan', lat: -2.9761, lng: 104.7754 },
  { city: 'Lampung', region: 'Bandar Lampung', lat: -5.3971, lng: 105.2668 },
  { city: 'Jakarta', region: 'DKI Jakarta', lat: -6.2088, lng: 106.8456 },
  { city: 'Bandung', region: 'Jawa Barat', lat: -6.9175, lng: 107.6191 },
  { city: 'Semarang', region: 'Jawa Tengah', lat: -6.9667, lng: 110.4167 },
  { city: 'Surabaya', region: 'Jawa Timur', lat: -7.2575, lng: 112.7521 },
  { city: 'Bali', region: 'Denpasar & Badung', lat: -8.6705, lng: 115.2126 },
  { city: 'Lombok', region: 'Mataram, NTB', lat: -8.5833, lng: 116.1167 },
  { city: 'Kupang', region: 'NTT', lat: -10.1772, lng: 123.607 },
  { city: 'Balikpapan', region: 'Kalimantan Timur', lat: -1.2379, lng: 116.8529 },
  { city: 'Banjarmasin', region: 'Kalimantan Selatan', lat: -3.3194, lng: 114.5908 },
  { city: 'Makassar', region: 'Sulawesi Selatan', lat: -5.1477, lng: 119.4327 },
  { city: 'Jayapura', region: 'Papua', lat: -2.5916, lng: 140.669 },
];

export default function IndonesiaCoverageMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let cancelled = false;

    import('leaflet').then((L) => {
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center: [-2.5, 117.5],
        zoom: 5,
        minZoom: 4,
        maxZoom: 16,
        scrollWheelZoom: true,
        zoomControl: true,
        attributionControl: true,
      });

      mapRef.current = map;

      // Free OpenStreetMap tiles (no API key required)
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      // Gold teardrop pin matching the reference design
      const goldPinIcon = L.divIcon({
        className: 'holic-gold-pin',
        html: `
          <div style="position:relative;width:26px;height:34px;transform:translate(-13px,-32px);filter:drop-shadow(0 3px 6px rgba(44,24,16,0.35));cursor:pointer;">
            <svg width="26" height="34" viewBox="0 0 26 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 0C5.82 0 0 5.82 0 13C0 22.75 13 34 13 34C13 34 26 22.75 26 13C26 5.82 20.18 0 13 0Z" fill="#D4A43C"/>
              <path d="M13 1C6.37 1 1 6.37 1 13C1 21.85 12.1 32.05 13 32.85C13.9 32.05 25 21.85 25 13C25 6.37 19.63 1 13 1Z" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.85"/>
              <circle cx="13" cy="12.5" r="4.5" fill="#FFFFFF"/>
            </svg>
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
        popupAnchor: [0, -30],
      });

      COVERAGE_LOCATIONS.forEach((loc) => {
        L.marker([loc.lat, loc.lng], { icon: goldPinIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:inherit;min-width:120px;">
              <div style="font-weight:700;color:#2C1810;font-size:13px;">${loc.city}</div>
              <div style="color:#6B5B53;font-size:11px;margin-top:2px;">${loc.region}</div>
            </div>`
          );
      });

      // Fit nicely to Indonesia bounds
      const bounds = L.latLngBounds(COVERAGE_LOCATIONS.map((l) => [l.lat, l.lng]));
      map.fitBounds(bounds, { padding: [24, 24] });
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const handleResetView = () => {
    if (!mapRef.current) return;
    import('leaflet').then((L) => {
      if (!mapRef.current) return;
      const bounds = L.latLngBounds(COVERAGE_LOCATIONS.map((l) => [l.lat, l.lng]));
      mapRef.current.fitBounds(bounds, { padding: [24, 24], animate: true });
    });
  };

  return (
    <div className="relative w-full h-[300px] sm:h-[380px] rounded-2xl overflow-hidden border border-neutral-200/80 bg-[#FAF9F6] z-0">
      <div ref={containerRef} className="w-full h-full z-0" />
      <button
        type="button"
        onClick={handleResetView}
        className="absolute top-3 right-3 z-[400] px-3 py-1.5 rounded-full bg-white/95 hover:bg-white border border-neutral-200 shadow-sm text-[11px] font-semibold text-[#2C1810] transition-colors"
      >
        Reset Zoom
      </button>
    </div>
  );
}
