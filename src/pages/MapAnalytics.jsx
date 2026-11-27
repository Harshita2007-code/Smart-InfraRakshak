import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { CATEGORIES, STATUSES } from '../data/demoData';
import { useComplaints } from '../context/ComplaintContext';
import ComplaintMap from '../components/ComplaintMap';

const STATUS_CHART_COLORS = {
  Submitted: '#64748b',
  Pending: '#d97706',
  'In Progress': '#2563eb',
  Resolved: '#059669',
  Reopened: '#dc2626',
};

export default function MapAnalytics() {
  const { complaints } = useComplaints();

  const categoryData = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      name: cat.replace('Damaged Public Facilities', 'Public Facilities'),
      count: complaints.filter((c) => c.category === cat).length,
    }));
  }, [complaints]);

  const statusData = useMemo(() => {
    return STATUSES.map((st) => ({
      name: st,
      value: complaints.filter((c) => c.status === st).length,
    })).filter((item) => item.value > 0);
  }, [complaints]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-navy-900">
          Map &amp; Demo Analytics
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Geographic overview and summary charts of reported issues (fictional demo data).
        </p>
      </div>

      {/* Map Section */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-navy-900">
              Complaint Locations (OpenStreetMap)
            </h2>
            <p className="text-xs text-slate-500">
              Click any marker to view complaint ID, category, and current status.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500" /> Submitted
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600" /> Pending
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> In Progress
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Resolved
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600" /> Reopened
            </span>
          </div>
        </div>
        <ComplaintMap complaints={complaints} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Bar Chart */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <h2 className="text-base font-semibold text-navy-900 mb-1">
            Complaints by Category (Demo Data)
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Distribution across infrastructure types
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 16, left: -12, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#475569' }}
                  angle={-20}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#243b53" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <h2 className="text-base font-semibold text-navy-900 mb-1">
            Complaints by Status (Demo Data)
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Current resolution progress
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={85}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={STATUS_CHART_COLORS[entry.name] || '#334e68'}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
