import React, { createContext, useContext, useState } from 'react';
import { INITIAL_COMPLAINTS } from '../data/demoData';
import { generateComplaintId, TODAY_STR } from '../utils/complaintUtils';

const ComplaintContext = createContext(null);

export function ComplaintProvider({ children }) {
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const [role, setRole] = useState('Citizen'); // 'Citizen' | 'Municipal Authority' | 'Field Worker'
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const signIn = (selectedRole, name, identifier) => {
    setRole(selectedRole);
    setCurrentUser({
      role: selectedRole,
      name: name?.trim() || `Demo ${selectedRole}`,
      identifier: identifier?.trim() || 'DEMO-USER',
    });
    setIsSignedIn(true);
  };

  const signOut = () => {
    setIsSignedIn(false);
    setCurrentUser(null);
  };

  const addComplaint = (formData) => {
    const newId = generateComplaintId(complaints.length);
    // Generate slight coordinate offset around city center for map display
    const latOffset = (Math.random() - 0.5) * 0.02;
    const lngOffset = (Math.random() - 0.5) * 0.02;

    const newComplaint = {
      id: newId,
      category: formData.category,
      description: formData.description.trim(),
      location: formData.location.trim(),
      ward: formData.ward,
      date: TODAY_STR,
      priority: 'Medium',
      status: 'Submitted',
      department: '',
      assignedWorker: '',
      deadline: '',
      citizenName: formData.citizenName?.trim() || 'Demo Citizen',
      lat: 28.6692 + latOffset,
      lng: 77.4538 + lngOffset,
      beforePhoto: formData.beforePhoto || '',
      afterPhoto: '',
      completionNote: '',
      citizenVerification: null,
      history: [
        {
          date: TODAY_STR,
          status: 'Submitted',
          note: 'Complaint registered by citizen.',
        },
      ],
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    return newComplaint;
  };

  const updateComplaint = (id, updates, historyNote) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = updates.status || item.status;
        const shouldAddHistory =
          (updates.status && updates.status !== item.status) || Boolean(historyNote);

        const nextHistory = shouldAddHistory
          ? [
              ...item.history,
              {
                date: TODAY_STR,
                status: nextStatus,
                note: historyNote || `Status updated to ${nextStatus}.`,
              },
            ]
          : item.history;

        return {
          ...item,
          ...updates,
          history: nextHistory,
        };
      })
    );
  };

  const verifyResolution = (id, verification) => {
    setComplaints((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const isNotFixed = verification === 'Not Fixed';
        const nextStatus = isNotFixed ? 'Reopened' : item.status;
        const note = isNotFixed
          ? 'Citizen marked as Not Fixed. Complaint reopened for further action.'
          : `Citizen verified resolution as: ${verification}.`;

        return {
          ...item,
          citizenVerification: verification,
          status: nextStatus,
          history: [
            ...item.history,
            {
              date: TODAY_STR,
              status: nextStatus,
              note,
            },
          ],
        };
      })
    );
  };

  return (
    <ComplaintContext.Provider
      value={{
        complaints,
        role,
        setRole,
        isSignedIn,
        currentUser,
        signIn,
        signOut,
        addComplaint,
        updateComplaint,
        verifyResolution,
      }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaints() {
  const ctx = useContext(ComplaintContext);
  if (!ctx) {
    throw new Error('useComplaints must be used within a ComplaintProvider');
  }
  return ctx;
}
