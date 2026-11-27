import React from 'react';

export default function SummaryCard({ title, value, subtitle, icon: Icon, accent = 'navy' }) {
  const accentMap = {
    navy: 'bg-navy-50 text-navy-800 border-navy-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    blue: 'bg-sky-50 text-sky-800 border-sky-200',
    green: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    red: 'bg-red-50 text-red-800 border-red-200',
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <p className="text-2xl font-semibold text-slate-900 mt-1">{value}</p>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {Icon && (
        <div className={`p-2.5 rounded-md border ${accentMap[accent] || accentMap.navy}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
