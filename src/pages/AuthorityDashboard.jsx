import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, AlertTriangle, Clock, ClipboardList, CheckCircle2 } from 'lucide-react';
import {
  CATEGORIES,
  DEPARTMENTS,
  FIELD_WORKERS,
  PRIORITIES,
  STATUSES,
  WARDS,
} from '../data/demoData';
import { useComplaints } from '../context/ComplaintContext';
import { isOverdue } from '../utils/complaintUtils';
import SummaryCard from '../components/SummaryCard';
import { StatusBadge } from '../components/StatusBadge';

export default function AuthorityDashboard() {
  const { complaints, updateComplaint } = useComplaints();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [wardFilter, setWardFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const unresolvedCount = complaints.filter((c) => c.status !== 'Resolved').length;
  const highPriorityCount = complaints.filter(
    (c) => (c.priority === 'High' || c.priority === 'Critical') && c.status !== 'Resolved'
  ).length;
  const overdueCount = complaints.filter((c) => isOverdue(c)).length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  // Demo average resolution time in days for resolved complaints
  const avgResolutionDays = useMemo(() => {
    const resolved = complaints.filter((c) => c.status === 'Resolved');
    if (resolved.length === 0) return '—';
    const totalDays = resolved.reduce((acc, c) => {
      const start = new Date(c.date);
      const lastEntry = c.history[c.history.length - 1];
      const end = lastEntry ? new Date(lastEntry.date) : start;
      const diff = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
      return acc + diff;
    }, 0);
    return `${(totalDays / resolved.length).toFixed(1)} days`;
  }, [complaints]);

  const filtered = useMemo(() => {
    return complaints.filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.id.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.ward.toLowerCase().includes(q) ||
        (c.assignedWorker && c.assignedWorker.toLowerCase().includes(q));
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
      const matchesWard = wardFilter === 'All' || c.ward === wardFilter;
      const matchesPriority = priorityFilter === 'All' || c.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesCategory && matchesWard && matchesPriority;
    });
  }, [complaints, searchQuery, statusFilter, categoryFilter, wardFilter, priorityFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-navy-900">
          Municipal Authority Dashboard
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Assign departments, dispatch field workers, and manage complaint priorities and deadlines (demo data).
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          title="Unresolved Complaints"
          value={unresolvedCount}
          subtitle={`${highPriorityCount} high/critical priority`}
          icon={ClipboardList}
          accent="navy"
        />
        <SummaryCard
          title="Overdue"
          value={overdueCount}
          subtitle="Past target deadline"
          icon={Clock}
          accent="red"
        />
        <SummaryCard
          title="Resolved"
          value={resolvedCount}
          subtitle="Completed repairs"
          icon={CheckCircle2}
          accent="green"
        />
        <SummaryCard
          title="Avg. Resolution Time"
          value={avgResolutionDays}
          subtitle="Demo analytics estimate"
          icon={AlertTriangle}
          accent="amber"
        />
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ID, location, worker..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-600"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full py-2 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-600"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={wardFilter}
          onChange={(e) => setWardFilter(e.target.value)}
          className="w-full py-2 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-600"
        >
          <option value="All">All Wards</option>
          {WARDS.map((w) => (
            <option key={w} value={w}>
              {w}
            </option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="w-full py-2 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-600"
        >
          <option value="All">All Priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full py-2 px-3 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-600"
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Management Table */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
              <tr>
                <th className="px-3 py-3">Complaint</th>
                <th className="px-3 py-3">Department</th>
                <th className="px-3 py-3">Field Worker</th>
                <th className="px-3 py-3">Priority</th>
                <th className="px-3 py-3">Deadline</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filtered.map((c) => {
                const overdue = isOverdue(c);
                const isHigh = c.priority === 'High' || c.priority === 'Critical';
                return (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-mono text-xs font-semibold text-navy-800">
                          {c.id}
                        </span>
                        {overdue && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-medium bg-red-100 text-red-800">
                            Overdue
                          </span>
                        )}
                        {isHigh && c.status !== 'Resolved' && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-medium bg-orange-100 text-orange-800">
                            {c.priority}
                          </span>
                        )}
                      </div>
                      <div className="font-medium text-slate-900 mt-0.5">{c.category}</div>
                      <div className="text-xs text-slate-500">{c.ward}</div>
                    </td>

                    <td className="px-3 py-3">
                      <select
                        aria-label={`Department for ${c.id}`}
                        value={c.department}
                        onChange={(e) =>
                          updateComplaint(
                            c.id,
                            { department: e.target.value },
                            `Assigned to department: ${e.target.value || 'Unassigned'}.`
                          )
                        }
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white max-w-[160px]"
                      >
                        <option value="">Unassigned</option>
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-3 py-3">
                      <select
                        aria-label={`Field worker for ${c.id}`}
                        value={c.assignedWorker}
                        onChange={(e) =>
                          updateComplaint(
                            c.id,
                            { assignedWorker: e.target.value },
                            `Assigned to field worker: ${e.target.value || 'Unassigned'}.`
                          )
                        }
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white max-w-[140px]"
                      >
                        <option value="">Unassigned</option>
                        {FIELD_WORKERS.map((fw) => (
                          <option key={fw.id} value={fw.name}>
                            {fw.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-3 py-3">
                      <select
                        aria-label={`Priority for ${c.id}`}
                        value={c.priority}
                        onChange={(e) =>
                          updateComplaint(
                            c.id,
                            { priority: e.target.value },
                            `Priority updated to ${e.target.value}.`
                          )
                        }
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                      >
                        {PRIORITIES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-3 py-3">
                      <input
                        type="date"
                        aria-label={`Deadline for ${c.id}`}
                        value={c.deadline}
                        onChange={(e) =>
                          updateComplaint(
                            c.id,
                            { deadline: e.target.value },
                            `Target deadline set to ${e.target.value || 'None'}.`
                          )
                        }
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                      />
                    </td>

                    <td className="px-3 py-3">
                      <div className="flex flex-col gap-1">
                        <StatusBadge status={c.status} />
                        <select
                          aria-label={`Status for ${c.id}`}
                          value={c.status}
                          onChange={(e) =>
                            updateComplaint(c.id, { status: e.target.value })
                          }
                          className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    <td className="px-3 py-3 text-right whitespace-nowrap">
                      <Link
                        to={`/complaints/${c.id}`}
                        className="text-xs font-medium text-navy-700 hover:text-navy-900 underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
