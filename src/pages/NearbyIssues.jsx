import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { WARDS } from '../data/demoData';
import { useComplaints } from '../context/ComplaintContext';
import ComplaintMap from '../components/ComplaintMap';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';

export default function NearbyIssues() {
  const { complaints } = useComplaints();
  const [selectedWard, setSelectedWard] = useState('All');

  const nearbyComplaints = useMemo(() => {
    if (selectedWard === 'All') return complaints;
    return complaints.filter((c) => c.ward === selectedWard);
  }, [complaints, selectedWard]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-navy-900">Nearby Issues</h1>
          <p className="text-sm text-slate-600 mt-1">
            Explore reported infrastructure problems near a selected ward or area (demo data).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="nearby-ward" className="text-xs font-medium text-slate-600">
            Select Area / Ward:
          </label>
          <select
            id="nearby-ward"
            value={selectedWard}
            onChange={(e) => setSelectedWard(e.target.value)}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy-600"
          >
            <option value="All">All Wards</option>
            {WARDS.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-3">
        <h2 className="text-base font-semibold text-navy-900">
          Map View ({nearbyComplaints.length} issues shown)
        </h2>
        <ComplaintMap complaints={nearbyComplaints} />
      </div>

      {/* Nearby List */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="text-base font-semibold text-navy-900">
            Reported Issues {selectedWard !== 'All' ? `in ${selectedWard}` : 'Across All Wards'}
          </h2>
        </div>
        <div className="divide-y divide-slate-200">
          {nearbyComplaints.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              No demo issues reported in this ward.
            </p>
          ) : (
            nearbyComplaints.map((c) => (
              <div
                key={c.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-semibold text-navy-800">{c.id}</span>
                    <span className="text-sm font-medium text-slate-900">{c.category}</span>
                    <PriorityBadge priority={c.priority} />
                  </div>
                  <p className="text-sm text-slate-600">{c.description}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {c.location} ({c.ward})
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={c.status} />
                  <Link
                    to={`/complaints/${c.id}`}
                    className="text-xs font-medium text-navy-700 hover:text-navy-900 border border-slate-300 rounded px-2.5 py-1.5 bg-white"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
