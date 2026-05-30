"use client";

import { useEffect, useState } from "react";
import { getApplications, updateApplicationStatus, deleteApplication } from "@/app/actions/applicationActions";
import { Check, X, Trash2, Clock, MapPin, Building2, Phone, Mail, Hash } from "lucide-react";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getApplications();
      setApplications(data);
    } catch (err: any) {
      setError("Failed to fetch applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: 'approved' | 'rejected') => {
    if (!confirm(`Are you sure you want to mark this application as ${status}?`)) return;
    const res = await updateApplicationStatus(id, status);
    if (res.success) {
      fetchApplications();
    } else {
      alert("Failed to update status.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this application?")) return;
    const res = await deleteApplication(id);
    if (res.success) {
      fetchApplications();
    } else {
      alert("Failed to delete application.");
    }
  };

  if (loading) {
    return <div className="p-10 text-charcoal">Loading applications...</div>;
  }

  return (
    <div className="p-10 max-w-[1400px] mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-display text-charcoal mb-2">Membership Applications</h1>
        <p className="text-[#867C7D]">Review and manage new member registrations.</p>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-600 mb-6 rounded-lg">{error}</div>}

      <div className="grid grid-cols-1 gap-6">
        {applications.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-2xl shadow-sm border border-black/5">
            <p className="text-[#867C7D]">No applications found.</p>
          </div>
        ) : (
          applications.map((app) => (
            <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-black/5 flex flex-col md:flex-row gap-6">
              
              <div className="flex-1 space-y-4">
                <div className="flex items-start gap-6">
                  {/* Avatar/Image Preview */}
                  <div className="w-20 h-20 shrink-0 bg-[#F5F0EB] rounded-2xl flex items-center justify-center overflow-hidden border border-[#867C7D]/20">
                    {app.image ? (
                      <img src={app.image} alt={app.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[#B78B5A] font-bold text-xl">{app.name.substring(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-charcoal">{app.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        app.status === 'approved' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#555]">
                      <div className="flex items-center gap-2"><Mail size={16} className="text-[#B78B5A]"/> {app.email}</div>
                      <div className="flex items-center gap-2"><Phone size={16} className="text-[#B78B5A]"/> {app.phone}</div>
                      <div className="flex items-center gap-2"><Hash size={16} className="text-[#B78B5A]"/> COA: {app.coaRegistration}</div>
                      <div className="flex items-center gap-2"><MapPin size={16} className="text-[#B78B5A]"/> {app.officeLocation}</div>
                      {app.firmName && <div className="flex items-center gap-2 col-span-2"><Building2 size={16} className="text-[#B78B5A]"/> Firm: {app.firmName}</div>}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md font-semibold">
                    {app.experience || 0} Yrs Experience
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md font-semibold">
                    {app.projects || 0} Projects
                  </span>
                  {app.tags && app.tags.map((tag: string) => (
                    tag.trim() && <span key={tag} className="text-xs bg-[#F5F0EB] text-[#B78B5A] px-2 py-1 rounded-md border border-[#B78B5A]/20">
                      {tag}
                    </span>
                  ))}
                </div>

                {app.summary && (
                  <div className="mt-4 p-4 bg-[#F5F3EE] rounded-xl text-sm text-charcoal/80">
                    <strong>Summary:</strong> {app.summary}
                  </div>
                )}
                
                {app.latestProjectImage && (
                  <div className="mt-4 p-4 border border-[#867C7D]/20 rounded-xl flex gap-4 items-center">
                     <img src={app.latestProjectImage} alt="Latest Project" className="w-24 h-16 object-cover rounded-lg border border-black/10" />
                     <div className="text-sm">
                       <strong>Latest Project:</strong><br />
                       <span className="text-[#555]">{app.latestProjectName || "Unnamed Project"}</span>
                     </div>
                  </div>
                )}

                <div className="text-xs text-[#867C7D] flex items-center gap-1 pt-2">
                  <Clock size={12} /> Applied on: {new Date(app.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="flex md:flex-col justify-end gap-3 min-w-[140px]">
                {app.status === 'pending' && (
                  <>
                    <button 
                      onClick={() => handleStatusChange(app.id, 'approved')}
                      className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-xl text-sm font-medium transition-colors"
                    >
                      <Check size={16} /> Approve
                    </button>
                    <button 
                      onClick={() => handleStatusChange(app.id, 'rejected')}
                      className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-xl text-sm font-medium transition-colors"
                    >
                      <X size={16} /> Reject
                    </button>
                  </>
                )}
                <button 
                  onClick={() => handleDelete(app.id)}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-charcoal py-2 px-4 rounded-xl text-sm font-medium transition-colors mt-auto"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}
