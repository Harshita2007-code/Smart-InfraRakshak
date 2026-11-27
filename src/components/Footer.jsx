import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <p>
          <span className="font-semibold text-navy-900">InfraRakshak</span> — Public Infrastructure Reporting &amp; Management Platform
        </p>
        <p>&copy; 2026 InfraRakshak Civic Services</p>
      </div>
    </footer>
  );
}
