import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Upload, CheckCircle2, Wrench } from 'lucide-react';
import { FIELD_WORKERS } from '../data/demoData';
import { useComplaints } from '../context/ComplaintContext';
import { PriorityBadge, StatusBadge } from '../components/StatusBadge';
import { isOverdue } from '../utils/complaintUtils';

export default function FieldWorkerPortal() {
  const { complaints, updateComplaint } = useComplaints();
  const [selectedWorker, setSelectedWorker] = useState('All');
  const [notes, setNotes] = useState({});
  const [afterPhotos, setAfterPhotos] = useState({});
  const [savedId, setSavedId] = useState(null);

  const assignedTasks = useMemo(() => {
    return complaints.filter((c) => {
      if (!c.assignedWorker) return false;
      if (selectedWorker === 'All') return true;
      return c.assignedWorker === selectedWorker;
    });
  }, [complaints, selectedWorker]);

  const handlePhotoSelect = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setAfterPhotos((prev) => ({ ...prev, [id]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUpdate = (task) => {
    const noteText = notes[task.id] !== undefined ? notes[task.id] : task.completionNote;
    const photoData = afterPhotos[task.id] !== undefined ? afterPhotos[task.id] : task.afterPhoto;

    updateComplaint(
      task.id,
      {
        completionNote: noteText,
        afterPhoto: photoData,
      },
      noteText ? `Field worker update: ${noteText}` : 'Field worker updated repair details.'
    );
    setSavedId(task.id);
    setTimeout(() => setSavedId(null), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-navy-900">Field Worker Portal</h1>
          <p className="text-sm text-slate-600 mt-1">
            View assigned repair tasks, update status, and attach completion notes &amp; after-repair photos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="worker-filter" className="text-xs font-medium text-slate-600">
            Worker:
          </label>
          <select
            id="worker-filter"
            value={selectedWorker}
            onChange={(e) => setSelectedWorker(e.target.value)}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy-600"
          >
            <option value="All">All Assigned Workers</option>
            {FIELD_WORKERS.map((fw) => (
              <option key={fw.id} value={fw.name}>
                {fw.name} ({fw.department})
              </option>
            ))}
          </select>
        </div>
      </div>

      {assignedTasks.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500">
          No tasks currently assigned for this selection.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {assignedTasks.map((task) => {
            const currentNote =
              notes[task.id] !== undefined ? notes[task.id] : task.completionNote || '';
            const currentPhoto =
              afterPhotos[task.id] !== undefined ? afterPhotos[task.id] : task.afterPhoto || '';
            const overdue = isOverdue(task);

            return (
              <div
                key={task.id}
                className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-navy-800">
                        {task.id}
                      </span>
                      <span className="text-base font-semibold text-slate-900">
                        {task.category}
                      </span>
                      {overdue && (
                        <span className="px-1.5 py-0.5 rounded text-[11px] font-medium bg-red-100 text-red-800">
                          Overdue
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Assigned to: <strong>{task.assignedWorker}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <PriorityBadge priority={task.priority} />
                    <StatusBadge status={task.status} />
                  </div>
                </div>

                <p className="text-sm text-slate-700">{task.description}</p>

                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-navy-700" />
                    {task.location} ({task.ward})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-navy-700" />
                    Deadline: {task.deadline || 'Not set'}
                  </span>
                </div>

                {/* Status Update */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor={`status-${task.id}`}
                      className="text-xs font-medium text-slate-700 flex items-center gap-1.5"
                    >
                      <Wrench className="w-3.5 h-3.5 text-navy-700" />
                      Update Task Status:
                    </label>
                    <select
                      id={`status-${task.id}`}
                      value={task.status}
                      onChange={(e) =>
                        updateComplaint(
                          task.id,
                          { status: e.target.value },
                          `Field worker ${task.assignedWorker} updated status to ${e.target.value}.`
                        )
                      }
                      className="border border-slate-300 rounded px-2.5 py-1 text-xs bg-white"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>

                  {/* Completion Note */}
                  <div>
                    <label
                      htmlFor={`note-${task.id}`}
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Completion / Repair Note
                    </label>
                    <textarea
                      id={`note-${task.id}`}
                      rows={2}
                      value={currentNote}
                      onChange={(e) =>
                        setNotes((prev) => ({ ...prev, [task.id]: e.target.value }))
                      }
                      placeholder="Enter work completed or observations..."
                      className="w-full border border-slate-300 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-navy-600"
                    />
                  </div>

                  {/* After-Repair Photo */}
                  <div>
                    <label
                      htmlFor={`after-photo-${task.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-navy-700 hover:text-navy-900 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload After-Repair Photo</span>
                      <input
                        id={`after-photo-${task.id}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handlePhotoSelect(task.id, e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                    {currentPhoto && (
                      <div className="mt-2">
                        <img
                          src={currentPhoto}
                          alt="After repair preview"
                          className="h-32 w-full object-cover rounded border border-slate-200"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <Link
                      to={`/complaints/${task.id}`}
                      className="text-xs font-medium text-navy-700 hover:text-navy-900 underline"
                    >
                      View Full Details
                    </Link>

                    <div className="flex items-center gap-2">
                      {savedId === task.id && (
                        <span className="text-xs text-emerald-700 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Saved
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleSaveUpdate(task)}
                        className="px-3 py-1.5 text-xs font-medium bg-navy-800 hover:bg-navy-900 text-white rounded-md"
                      >
                        Save Note &amp; Photo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
