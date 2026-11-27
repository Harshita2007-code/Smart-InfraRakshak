export const TODAY_STR = '2026-11-27';

export function isOverdue(complaint) {
  if (!complaint.deadline) return false;
  if (complaint.status === 'Resolved') return false;
  return complaint.deadline < TODAY_STR;
}

export function getStatusClasses(status) {
  switch (status) {
    case 'Submitted':
      return 'bg-slate-100 text-slate-700 border-slate-300';
    case 'Pending':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'In Progress':
      return 'bg-blue-50 text-blue-800 border-blue-200';
    case 'Resolved':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Reopened':
      return 'bg-red-50 text-red-800 border-red-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

export function getPriorityClasses(priority) {
  switch (priority) {
    case 'Low':
      return 'bg-slate-100 text-slate-700 border-slate-200';
    case 'Medium':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'High':
      return 'bg-orange-50 text-orange-800 border-orange-200';
    case 'Critical':
      return 'bg-red-50 text-red-800 border-red-300 font-semibold';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

export function generateComplaintId(existingCount) {
  const num = 1001 + existingCount;
  return `IR-2026-${num}`;
}
