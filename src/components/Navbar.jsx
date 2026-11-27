import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShieldCheck, Menu, X, UserCheck, LogOut } from 'lucide-react';
import { useComplaints } from '../context/ComplaintContext';

const ROLE_NAV_ITEMS = {
  Citizen: [
    { to: '/', label: 'Dashboard' },
    { to: '/report', label: 'Report an Issue' },
    { to: '/complaints', label: 'My Complaints' },
    { to: '/nearby', label: 'Nearby Issues' },
  ],
  'Municipal Authority': [
    { to: '/authority', label: 'Authority Dashboard' },
    { to: '/analytics', label: 'Map & Analytics' },
  ],
  'Field Worker': [
    { to: '/worker', label: 'Assigned Tasks' },
  ],
};

export default function Navbar() {
  const { role, setRole, currentUser, signOut } = useComplaints();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const navItems = ROLE_NAV_ITEMS[role] || ROLE_NAV_ITEMS.Citizen;

  const handleRoleChange = (e) => {
    const nextRole = e.target.value;
    setRole(nextRole);
    if (nextRole === 'Citizen') navigate('/');
    if (nextRole === 'Municipal Authority') navigate('/authority');
    if (nextRole === 'Field Worker') navigate('/worker');
    setMobileOpen(false);
  };

  return (
    <header className="bg-navy-900 text-white border-b border-navy-800 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <NavLink to="/" className="flex items-center gap-2.5 font-semibold text-lg tracking-tight">
            <ShieldCheck className="w-6 h-6 text-sky-300" />
            <span>InfraRakshak</span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-navy-800 text-white'
                      : 'text-navy-100 hover:bg-navy-800/60 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Role Switcher & Sign Out (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            {currentUser && (
              <span className="text-xs text-navy-200">
                {currentUser.name}
              </span>
            )}
            <div className="flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-sky-300" />
              <select
                id="role-select"
                aria-label="Demo Role Switcher"
                value={role}
                onChange={handleRoleChange}
                className="bg-navy-800 text-white text-xs border border-navy-600 rounded px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-sky-400"
              >
                <option value="Citizen">Citizen</option>
                <option value="Municipal Authority">Municipal Authority</option>
                <option value="Field Worker">Field Worker</option>
              </select>
            </div>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1 text-xs text-navy-100 hover:text-white bg-navy-800 hover:bg-navy-700 border border-navy-600 rounded px-2.5 py-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-navy-100 hover:bg-navy-800 focus:outline-none"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-900 border-t border-navy-800 px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-navy-800 text-white'
                    : 'text-navy-100 hover:bg-navy-800/60 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-2 border-t border-navy-800 flex items-center justify-between gap-2">
            <select
              value={role}
              onChange={handleRoleChange}
              className="bg-navy-800 text-white text-xs border border-navy-600 rounded px-2.5 py-1.5"
            >
              <option value="Citizen">Citizen</option>
              <option value="Municipal Authority">Municipal Authority</option>
              <option value="Field Worker">Field Worker</option>
            </select>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                signOut();
              }}
              className="inline-flex items-center gap-1 text-xs text-navy-100 bg-navy-800 border border-navy-600 rounded px-2.5 py-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
