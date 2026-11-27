import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, X } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

const STATUS_COLORS = {
  Submitted: '#64748b',
  Pending: '#d97706',
  'In Progress': '#2563eb',
  Resolved: '#059669',
  Reopened: '#dc2626',
};

// Map lat/lng around center (28.6692, 77.4538) to SVG coordinates (0..800, 0..380)
function projectToSvg(lat, lng) {
  const minLat = 28.656;
  const maxLat = 28.682;
  const minLng = 77.438;
  const maxLng = 77.470;

  const x = ((lng - minLng) / (maxLng - minLng)) * 720 + 40;
  const y = (1 - (lat - minLat) / (maxLat - minLat)) * 300 + 40;

  return {
    x: Math.max(30, Math.min(770, x)),
    y: Math.max(30, Math.min(350, y)),
  };
}

export default function ComplaintMap({ complaints }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="relative w-full rounded-md border border-slate-200 bg-slate-100 overflow-hidden">
      <svg
        viewBox="0 0 800 380"
        className="w-full h-80 sm:h-96 block select-none"
        role="img"
        aria-label="Interactive ward map of reported infrastructure complaints"
      >
        {/* Background */}
        <rect width="800" height="380" fill="#f1f5f9" />

        {/* Subtle Park / Green Zones */}
        <rect x="520" y="50" width="130" height="80" rx="6" fill="#dcfce7" stroke="#bbf7d0" />
        <text x="585" y="94" textAnchor="middle" fontSize="10" fill="#166534" fontWeight="500">
          Rajendra Park
        </text>
        <rect x="90" y="240" width="110" height="70" rx="6" fill="#dcfce7" stroke="#bbf7d0" />
        <text x="145" y="279" textAnchor="middle" fontSize="10" fill="#166534" fontWeight="500">
          Civic Greens
        </text>

        {/* Major Roads (Horizontal) */}
        <line x1="0" y1="100" x2="800" y2="100" stroke="#ffffff" strokeWidth="10" />
        <line x1="0" y1="190" x2="800" y2="190" stroke="#ffffff" strokeWidth="14" />
        <line x1="0" y1="290" x2="800" y2="290" stroke="#ffffff" strokeWidth="10" />

        {/* Major Roads (Vertical) */}
        <line x1="160" y1="0" x2="160" y2="380" stroke="#ffffff" strokeWidth="10" />
        <line x1="380" y1="0" x2="380" y2="380" stroke="#ffffff" strokeWidth="14" />
        <line x1="600" y1="0" x2="600" y2="380" stroke="#ffffff" strokeWidth="10" />

        {/* Secondary Streets */}
        <line x1="0" y1="50" x2="800" y2="50" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="0" y1="145" x2="800" y2="145" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="0" y1="240" x2="800" y2="240" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="270" y1="0" x2="270" y2="380" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="490" y1="0" x2="490" y2="380" stroke="#e2e8f0" strokeWidth="2" />
        <line x1="700" y1="0" x2="700" y2="380" stroke="#e2e8f0" strokeWidth="2" />

        {/* Road & Ward Labels */}
        <text x="392" y="186" fontSize="10" fill="#64748b" fontWeight="600">
          Station Road
        </text>
        <text x="386" y="45" fontSize="10" fill="#64748b" fontWeight="600">
          Civil Lines
        </text>
        <text x="168" y="96" fontSize="10" fill="#64748b" fontWeight="600">
          Patel Marg
        </text>
        <text x="608" y="286" fontSize="10" fill="#64748b" fontWeight="600">
          Nehru Colony
        </text>

        {/* Complaint Pins */}
        {complaints.map((c) => {
          if (typeof c.lat !== 'number' || typeof c.lng !== 'number') return null;
          const { x, y } = projectToSvg(c.lat, c.lng);
          const color = STATUS_COLORS[c.status] || '#334e68';
          const isSelected = selected?.id === c.id;

          return (
            <g
              key={c.id}
              transform={`translate(${x}, ${y})`}
              onClick={() => setSelected(c)}
              className="cursor-pointer"
            >
              {isSelected && (
                <circle r="14" fill={color} fillOpacity="0.25" />
              )}
              <circle
                r={isSelected ? 9 : 7}
                fill={color}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <title>{`${c.id}: ${c.category} (${c.status})`}</title>
            </g>
          );
        })}
      </svg>

      {/* Selected Complaint Popup Card */}
      {selected && (
        <div className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-80 bg-white border border-slate-200 rounded-lg shadow-md p-3.5 text-sm z-20">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-xs font-semibold text-navy-800">
                {selected.id}
              </span>
              <h3 className="font-semibold text-slate-900">{selected.category}</h3>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="text-slate-400 hover:text-slate-600 p-0.5"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-navy-700" />
            {selected.location} ({selected.ward})
          </p>
          <div className="mt-2.5 flex items-center justify-between">
            <StatusBadge status={selected.status} />
            <Link
              to={`/complaints/${selected.id}`}
              className="text-xs font-medium text-navy-700 hover:text-navy-900 underline"
            >
              View Details
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
