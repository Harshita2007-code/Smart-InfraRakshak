import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ComplaintProvider, useComplaints } from './context/ComplaintContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SignInPortal from './pages/SignInPortal';
import CitizenDashboard from './pages/CitizenDashboard';
import ReportIssue from './pages/ReportIssue';
import MyComplaints from './pages/MyComplaints';
import ComplaintDetails from './pages/ComplaintDetails';
import NearbyIssues from './pages/NearbyIssues';
import AuthorityDashboard from './pages/AuthorityDashboard';
import FieldWorkerPortal from './pages/FieldWorkerPortal';
import MapAnalytics from './pages/MapAnalytics';

function AppContent() {
  const { isSignedIn } = useComplaints();

  if (!isSignedIn) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <SignInPortal />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<CitizenDashboard />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/complaints" element={<MyComplaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="/nearby" element={<NearbyIssues />} />
          <Route path="/authority" element={<AuthorityDashboard />} />
          <Route path="/worker" element={<FieldWorkerPortal />} />
          <Route path="/analytics" element={<MapAnalytics />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ComplaintProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ComplaintProvider>
  );
}
