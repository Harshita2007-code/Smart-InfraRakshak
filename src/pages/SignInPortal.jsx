import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Building2, Wrench, ArrowRight } from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';
import { FIELD_WORKERS } from '../data/demoData';

export default function SignInPortal() {
  const { signIn } = useComplaints();
  const navigate = useNavigate();

  const [citizenName, setCitizenName] = useState('Aarav Mehta');
  const [citizenContact, setCitizenContact] = useState('9876543210');

  const [officerName, setOfficerName] = useState('S. K. Verma');
  const [officerId, setOfficerId] = useState('MUN-ADMIN-04');

  const [workerName, setWorkerName] = useState(FIELD_WORKERS[0].name);
  const [workerId, setWorkerId] = useState(FIELD_WORKERS[0].id);

  const handleCitizenSignIn = (e) => {
    e.preventDefault();
    signIn('Citizen', citizenName, citizenContact);
    navigate('/');
  };

  const handleAuthoritySignIn = (e) => {
    e.preventDefault();
    signIn('Municipal Authority', officerName, officerId);
    navigate('/authority');
  };

  const handleWorkerSignIn = (e) => {
    e.preventDefault();
    signIn('Field Worker', workerName, workerId);
    navigate('/worker');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Civic Bar */}
      <header className="bg-navy-900 text-white border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-semibold text-lg tracking-tight">
            <ShieldCheck className="w-6 h-6 text-sky-300" />
            <span>InfraRakshak</span>
          </div>
          <span className="text-xs text-navy-200">
            Public Infrastructure Reporting &amp; Management
          </span>
        </div>
      </header>

      {/* Main Sign-In Grid */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold text-navy-900">
            Select a Portal to Sign In
          </h1>
          <p className="text-sm text-slate-600">
            Choose your role below to access the Citizen, Municipal Authority, or Field Worker
            dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Citizen Sign-In */}
          <form
            onSubmit={handleCitizenSignIn}
            className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-navy-900">Citizen Portal</h2>
                  <p className="text-xs text-slate-500">Report &amp; track local issues</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  value={citizenContact}
                  onChange={(e) => setCitizenContact(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-900 text-white text-sm font-medium py-2.5 px-4 rounded-md transition-colors"
            >
              Sign In as Citizen
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* 2. Municipal Authority Sign-In */}
          <form
            onSubmit={handleAuthoritySignIn}
            className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md bg-navy-50 text-navy-800 border border-navy-200">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-navy-900">Municipal Authority</h2>
                  <p className="text-xs text-slate-500">Assign teams &amp; manage SLAs</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Officer Name
                </label>
                <input
                  type="text"
                  value={officerName}
                  onChange={(e) => setOfficerName(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Municipal ID
                </label>
                <input
                  type="text"
                  value={officerId}
                  onChange={(e) => setOfficerId(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-900 text-white text-sm font-medium py-2.5 px-4 rounded-md transition-colors"
            >
              Sign In as Authority
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* 3. Field Worker Sign-In */}
          <form
            onSubmit={handleWorkerSignIn}
            className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-navy-900">Field Worker Portal</h2>
                  <p className="text-xs text-slate-500">Update repairs &amp; upload photos</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Select Field Worker
                </label>
                <select
                  value={workerName}
                  onChange={(e) => {
                    const selected = FIELD_WORKERS.find((w) => w.name === e.target.value);
                    setWorkerName(e.target.value);
                    if (selected) setWorkerId(selected.id);
                  }}
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy-600"
                >
                  {FIELD_WORKERS.map((fw) => (
                    <option key={fw.id} value={fw.name}>
                      {fw.name} ({fw.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={workerId}
                  onChange={(e) => setWorkerId(e.target.value)}
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-900 text-white text-sm font-medium py-2.5 px-4 rounded-md transition-colors"
            >
              Sign In as Field Worker
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
