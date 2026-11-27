import React from 'react';
import { getPriorityClasses, getStatusClasses } from '../utils/complaintUtils';

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium border ${getStatusClasses(
        status
      )}`}
    >
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium border ${getPriorityClasses(
        priority
      )}`}
    >
      {priority}
    </span>
  );
}
