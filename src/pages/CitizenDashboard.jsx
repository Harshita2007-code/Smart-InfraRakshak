import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Clock,
  Wrench,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';
import SummaryCard from '../components/SummaryCard';
import { StatusBadge, PriorityBadge } from '../components/StatusBadge';

export default function CitizenDashboard() {
  const { complaints } = useComplaints();

  const submittedCount = complaints.filter((c) => c.status === 'Submitted').length;
  const pendingCount = complaints.filter((c) => c.status === 'Pending' || c.status === 'Reopened').length;
  const inProgressCount = complaints.filter((c) => c.status === 'In Progress').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  const recentComplaints = complaints.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header & Primary Action */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-navy-900">
            Citizen Service Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Report civic infrastructure issues and track repair progress in your ward.
          </p>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-900 text-white text-sm font-medium px-4 py-2.5 rounded-md transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          Report an Issue
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          title="Submitted"
          value={submittedCount}
          subtitle="Awaiting initial review"
          icon={FileText}
          accent="navy"
        />
        <SummaryCard
          title="Pending / Reopened"
          value={pendingCount}
          subtitle="Queued for action"
          icon={Clock}
          accent="amber"
        />
        <SummaryCard
          title="In Progress"
          value={inProgressCount}
          subtitle="Assigned to field teams"
          icon={Wrench}
          accent="blue"
        />
        <SummaryCard
          title="Resolved"
          value={resolvedCount}
          subtitle="Completed &amp; ready for check"
          icon={CheckCircle2}
          accent="green"
        />
      </div>

      {/* Recent Complaints */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-navy-900">Recent Complaints</h2>
            <p className="text-xs text-slate-500">Demo sample records across municipal wards</p>
          </div>
          <Link
            to="/complaints"
            className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:text-navy-900"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-slate-200">
          {recentComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="p-4 sm:px-5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-navy-800">
                    {complaint.id}
                  </span>
                  <span className="text-sm font-medium text-slate-900">
                    {complaint.category}
                  </span>
                  <PriorityBadge priority={complaint.priority} />
                </div>
                <p className="text-sm text-slate-600 line-clamp-1">{complaint.description}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {complaint.location} ({complaint.ward})
                  </span>
                  <span>Reported: {complaint.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <StatusBadge status={complaint.status} />
                <Link
                  to={`/complaints/${complaint.id}`}
                  className="text-xs font-medium text-navy-700 hover:text-navy-900 border border-slate-300 rounded px-2.5 py-1.5 bg-white hover:bg-slate-50"
                >
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
