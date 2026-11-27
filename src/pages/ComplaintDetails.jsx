import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, Building2, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';

export default function ComplaintDetails() {
  const { id } = useParams();
  const { complaints, verifyResolution } = useComplaints();

  const complaint = complaints.find((c) => c.id === id);

  if (!complaint) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-3">
        <h1 className="text-lg font-semibold text-navy-900">Complaint Not Found</h1>
        <p className="text-sm text-slate-600">
          No demo complaint record found with ID <span className="font-mono">{id}</span>.
        </p>
        <Link
          to="/complaints"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900 underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Complaints
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/complaints"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-navy-900"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Complaints
        </Link>
      </div>

      {/* Main Info Card */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-mono text-sm font-semibold text-navy-800 bg-navy-50 px-2.5 py-0.5 rounded border border-navy-200">
                {complaint.id}
              </span>
              <h1 className="text-xl font-semibold text-slate-900">{complaint.category}</h1>
            </div>
            <p className="text-sm text-slate-600 mt-2">{complaint.description}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <PriorityBadge priority={complaint.priority} />
            <StatusBadge status={complaint.status} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-navy-700 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Location &amp; Ward</p>
              <p className="font-medium text-slate-900">{complaint.location}</p>
              <p className="text-xs text-slate-600">{complaint.ward}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-navy-700 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Reported Date &amp; Deadline</p>
              <p className="font-medium text-slate-900">Reported: {complaint.date}</p>
              <p className="text-xs text-slate-600">
                Target Deadline: {complaint.deadline || 'Not set'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Building2 className="w-4 h-4 text-navy-700 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Assigned Department &amp; Worker</p>
              <p className="font-medium text-slate-900">
                {complaint.department || 'Pending Assignment'}
              </p>
              <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                <User className="w-3.5 h-3.5" />
                {complaint.assignedWorker || 'Unassigned'}
              </p>
            </div>
          </div>
        </div>

        {complaint.completionNote && (
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3 text-sm">
            <span className="font-medium text-slate-800">Field Worker Note: </span>
            <span className="text-slate-700">{complaint.completionNote}</span>
          </div>
        )}
      </div>

      {/* Citizen Verification Section for Resolved Issues */}
      {complaint.status === 'Resolved' && (
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-3">
          <h2 className="text-base font-semibold text-navy-900">Citizen Resolution Verification</h2>
          {complaint.citizenVerification ? (
            <div className="flex items-center gap-2 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md p-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                You marked this issue as: <strong>{complaint.citizenVerification}</strong>
              </span>
            </div>
          ) : (
            <>
              <p className="text-sm text-slate-600">
                Please confirm whether the repair work has been completed satisfactorily. If you
                select <strong>Not Fixed</strong>, the complaint will be reopened.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => verifyResolution(complaint.id, 'Fixed')}
                  className="px-3.5 py-2 text-sm font-medium bg-emerald-700 hover:bg-emerald-800 text-white rounded-md"
                >
                  Fixed
                </button>
                <button
                  type="button"
                  onClick={() => verifyResolution(complaint.id, 'Partially Fixed')}
                  className="px-3.5 py-2 text-sm font-medium bg-amber-600 hover:bg-amber-700 text-white rounded-md"
                >
                  Partially Fixed
                </button>
                <button
                  type="button"
                  onClick={() => verifyResolution(complaint.id, 'Not Fixed')}
                  className="px-3.5 py-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-md"
                >
                  Not Fixed (Reopen)
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {complaint.status === 'Reopened' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-2.5 text-sm text-red-900">
          <AlertTriangle className="w-5 h-5 text-red-700 shrink-0" />
          <span>
            This complaint was marked <strong>Not Fixed</strong> and has been{' '}
            <strong>Reopened</strong> for municipal follow-up.
          </span>
        </div>
      )}

      {/* Before & After Photos */}
      {(complaint.beforePhoto || complaint.afterPhoto) && (
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-3">
          <h2 className="text-base font-semibold text-navy-900">Before &amp; After Photos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {complaint.beforePhoto && (
              <div>
                <p className="text-xs font-medium text-slate-600 mb-1.5">Before Repair</p>
                <img
                  src={complaint.beforePhoto}
                  alt="Before repair"
                  className="w-full h-52 object-cover rounded-md border border-slate-200"
                />
              </div>
            )}
            {complaint.afterPhoto && (
              <div>
                <p className="text-xs font-medium text-slate-600 mb-1.5">After Repair</p>
                <img
                  src={complaint.afterPhoto}
                  alt="After repair"
                  className="w-full h-52 object-cover rounded-md border border-slate-200"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Status History */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-3">
        <h2 className="text-base font-semibold text-navy-900">Status History</h2>
        <ol className="space-y-3 border-l-2 border-navy-200 ml-2 pl-4">
          {complaint.history.map((entry, idx) => (
            <li key={idx} className="relative">
              <span className="w-2.5 h-2.5 bg-navy-700 rounded-full absolute -left-[21px] top-1.5" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-500">{entry.date}</span>
                <StatusBadge status={entry.status} />
              </div>
              <p className="text-sm text-slate-700 mt-1">{entry.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
