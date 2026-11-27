import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { CATEGORIES, WARDS } from '../data/demoData';
import { useComplaints } from '../context/ComplaintContext';

export default function ReportIssue() {
  const { addComplaint } = useComplaints();

  const [category, setCategory] = useState('');
  const [ward, setWard] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [citizenName, setCitizenName] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoPreview('');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors = {};
    if (!category) nextErrors.category = 'Please select an issue category.';
    if (!ward) nextErrors.ward = 'Please select a ward.';
    if (!location.trim()) nextErrors.location = 'Please enter the location or landmark.';
    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description = 'Please provide a brief description (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const created = addComplaint({
      category,
      ward,
      location,
      description,
      citizenName,
      beforePhoto: photoPreview,
    });

    setSubmittedComplaint(created);
    setCategory('');
    setWard('');
    setLocation('');
    setDescription('');
    setCitizenName('');
    setPhotoPreview('');
    setErrors({});
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-navy-900">Report an Infrastructure Issue</h1>
        <p className="text-sm text-slate-600 mt-1">
          Submit details of a civic problem. A demo complaint ID will be generated immediately.
        </p>
      </div>

      {submittedComplaint && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-900 space-y-1">
            <p className="font-semibold">
              Complaint Registered: <span className="font-mono">{submittedComplaint.id}</span>
            </p>
            <p>
              Your report for <strong>{submittedComplaint.category}</strong> at{' '}
              <strong>{submittedComplaint.location}</strong> has been added to the demo system.
            </p>
            <div className="pt-1 flex gap-3">
              <Link
                to={`/complaints/${submittedComplaint.id}`}
                className="font-medium underline text-emerald-800 hover:text-emerald-950"
              >
                View Complaint Details
              </Link>
              <Link
                to="/complaints"
                className="font-medium underline text-emerald-800 hover:text-emerald-950"
              >
                Go to My Complaints
              </Link>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 shadow-sm space-y-5"
        noValidate
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">
              Issue Category <span className="text-red-600">*</span>
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
            >
              <option value="">Select category...</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.category}
              </p>
            )}
          </div>

          {/* Ward */}
          <div>
            <label htmlFor="ward" className="block text-sm font-medium text-slate-700 mb-1">
              Ward <span className="text-red-600">*</span>
            </label>
            <select
              id="ward"
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
            >
              <option value="">Select ward...</option>
              {WARDS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
            {errors.ward && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.ward}
              </p>
            )}
          </div>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-1">
            Location / Landmark <span className="text-red-600">*</span>
          </label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Near Central Bus Stand, Station Road"
            className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.location}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">
            Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue clearly so field workers can locate and fix it..."
            className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
            </p>
          )}
        </div>

        {/* Citizen Name (Optional) */}
        <div>
          <label htmlFor="citizenName" className="block text-sm font-medium text-slate-700 mb-1">
            Your Name (Optional)
          </label>
          <input
            id="citizenName"
            type="text"
            value={citizenName}
            onChange={(e) => setCitizenName(e.target.value)}
            placeholder="e.g., Aarav Mehta"
            className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600"
          />
        </div>

        {/* Photo Upload & Preview */}
        <div>
          <label htmlFor="photo" className="block text-sm font-medium text-slate-700 mb-1">
            Upload Photo (Optional)
          </label>
          <label
            htmlFor="photo"
            className="flex items-center justify-center gap-2 border border-dashed border-slate-300 rounded-md p-4 text-sm text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <Upload className="w-4 h-4 text-navy-700" />
            <span>Choose an image file (JPG, PNG)</span>
            <input
              id="photo"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </label>
          {photoPreview && (
            <div className="mt-3">
              <p className="text-xs text-slate-500 mb-1">Photo Preview:</p>
              <img
                src={photoPreview}
                alt="Selected issue preview"
                className="max-h-48 rounded-md border border-slate-200 object-cover"
              />
            </div>
          )}
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          <Link
            to="/"
            className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-medium text-white bg-navy-800 hover:bg-navy-900 rounded-md transition-colors"
          >
            Submit Complaint
          </button>
        </div>
      </form>
    </div>
  );
}
