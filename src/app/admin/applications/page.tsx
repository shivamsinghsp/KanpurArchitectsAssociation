"use client";

import { useEffect, useState } from "react";
import { getApplications, updateApplicationStatus, deleteApplication } from "@/app/actions/applicationActions";
import { Check, X, Trash2, Clock, MapPin, Building2, Phone, Mail, Hash } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

type ApplicationChild = string | { name?: string; birthdate?: string };

type ApplicationRecord = {
  id: string;
  name: string;
  status?: string;
  image?: string;
  officeLocation?: string;
  residentialAddress?: string;
  email?: string;
  phone?: string;
  coaNumber?: string;
  coaRegistration?: string;
  firmName?: string;
  university?: string;
  graduationYear?: string;
  employmentType?: string;
  organizationName?: string;
  pincode?: string;
  dateOfBirth?: string;
  maritalStatus?: string;
  marriageAnniversary?: string;
  spouseBirthdate?: string;
  children?: ApplicationChild[];
  aadhar?: string;
  panCard?: string;
  academicDegree?: string;
  latestProjectImage?: string;
  latestProjectName?: string;
  createdAt?: string;
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [confirmAction, setConfirmAction] = useState<{
    id: string;
    type: "approve" | "reject" | "delete";
  } | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const getDownloadUrl = (url: string) => {
    if (!url) return '';
    return `/api/download?url=${encodeURIComponent(url)}`;
  };

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const data = await getApplications();
        if (!cancelled) setApplications(data as ApplicationRecord[]);
      } catch {
        if (!cancelled) setError("Failed to fetch applications.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleStatusChange = async (id: string, status: "approved" | "rejected") => {
    setConfirmAction({ id, type: status === "approved" ? "approve" : "reject" });
  };

  const handleDelete = async (id: string) => {
    setConfirmAction({ id, type: "delete" });
  };

  const runConfirmedAction = async () => {
    if (!confirmAction) return;

    setIsUpdating(true);
    setActionError("");

    try {
      if (confirmAction.type === "delete") {
        const res = await deleteApplication(confirmAction.id);
        if (!res.success) {
          setActionError(res.error || "Failed to delete application.");
          return;
        }
      } else {
        const status = confirmAction.type === "approve" ? "approved" : "rejected";
        const res = await updateApplicationStatus(confirmAction.id, status);
        if (!res.success) {
          setActionError(res.error || `Failed to update status.`);
          return;
        }
      }

      setConfirmAction(null);
      const data = await getApplications();
      setApplications(data as ApplicationRecord[]);
    } catch {
      setActionError("Something went wrong. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return <div className="py-10 text-charcoal">Loading applications...</div>;
  }

  const confirmCopy =
    confirmAction?.type === "approve"
      ? "Approve this membership application?"
      : confirmAction?.type === "reject"
        ? "Reject this membership application?"
        : "Permanently delete this application?";

  return (
    <div className="space-y-6">
      <div className="mb-10">
        <h1 className="text-3xl font-display text-charcoal mb-2">Membership Applications</h1>
        <p className="text-[#867C7D]">Review and manage new member registrations.</p>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100">{error}</div>}
      {actionError && !confirmAction && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100">{actionError}</div>
      )}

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

                    <div className="text-[#867C7D] flex flex-col gap-1.5 mt-4 text-[13px]">
                      <div className="flex items-center gap-2"><MapPin size={16} className="text-[#B78B5A]"/> Office: {app.officeLocation}</div>
                      {app.residentialAddress && (
                        <div className="flex items-center gap-2"><MapPin size={16} className="text-[#B78B5A]"/> Home: {app.residentialAddress}</div>
                      )}
                      <div className="flex items-center gap-2"><Mail size={16} className="text-[#B78B5A]"/> {app.email}</div>
                      <div className="flex items-center gap-2"><Phone size={16} className="text-[#B78B5A]"/> {app.phone}</div>
                      {app.coaNumber ? (
                        <div className="flex items-center gap-2"><Hash size={16} className="text-[#B78B5A]"/> COA No: <span className="font-bold text-charcoal">{app.coaNumber}</span>
                          {app.coaRegistration && app.coaRegistration.startsWith('http') && (
                            <span className="text-green-700 font-bold ml-1">(Doc Uploaded)</span>
                          )}
                        </div>
                      ) : app.coaRegistration && app.coaRegistration.startsWith('http') ? (
                        <div className="flex items-center gap-2">
                          <Hash size={16} className="text-[#B78B5A]"/> 
                          COA: 
                          <span className="text-green-700 font-bold ml-1">Uploaded</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2"><Hash size={16} className="text-[#B78B5A]"/> COA: N/A</div>
                      )}
                      {app.firmName && <div className="flex items-center gap-2"><Building2 size={16} className="text-[#B78B5A]"/> Firm: {app.firmName}</div>}
                    </div>
                  </div>
                </div>

                {/* Education & Employment */}
                <div className="mt-4 p-4 border border-[#867C7D]/20 rounded-xl bg-white text-sm">
                  <h4 className="font-bold text-charcoal mb-3 uppercase tracking-wider text-[11px]">Education & Employment</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#555]">
                    <div><strong>University:</strong> {app.university || 'N/A'}</div>
                    <div><strong>Graduation Year:</strong> {app.graduationYear || 'N/A'}</div>
                    <div><strong>Employment Type:</strong> {app.employmentType || 'N/A'}</div>
                    <div><strong>Organization/Studio:</strong> {app.organizationName || app.firmName || 'N/A'}</div>
                    <div><strong>Pincode:</strong> {app.pincode || 'N/A'}</div>
                  </div>
                </div>

                {/* Family Details */}
                <div className="mt-4 p-4 border border-[#867C7D]/20 rounded-xl bg-white text-sm">
                  <h4 className="font-bold text-charcoal mb-3 uppercase tracking-wider text-[11px]">Personal & Family</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#555]">
                    <div><strong>Date of Birth:</strong> {app.dateOfBirth || 'N/A'}</div>
                    <div><strong>Status:</strong> {app.maritalStatus || 'Single'}</div>
                    {app.maritalStatus === 'Married' && (
                      <>
                        <div><strong>Anniversary:</strong> {app.marriageAnniversary || 'N/A'}</div>
                        <div><strong>Spouse DOB:</strong> {app.spouseBirthdate || 'N/A'}</div>
                        <div className="sm:col-span-2">
                          <strong>Children:</strong> {app.children?.length ? app.children.map((c: ApplicationChild) => {
                            const name = typeof c === 'string' ? c : c.name;
                            const birthdate = typeof c === 'string' ? '' : c.birthdate;
                            return birthdate ? `${name} (DOB: ${birthdate})` : name;
                          }).join(', ') : 'None'}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Secure Identity Verification */}
                <div className="mt-4 p-4 border border-red-200 bg-red-50 rounded-xl text-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <h4 className="font-bold text-red-800 uppercase tracking-wider text-[11px]">Identity Verification</h4>
                    <span className="bg-red-200 text-red-800 text-[9px] px-2 py-0.5 rounded-full font-bold">SECURE</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-red-900 font-mono">
                    <div>
                      <strong>COA No:</strong> <span className="font-bold">{app.coaNumber || 'N/A'}</span>
                    </div>
                    <div>
                      <strong>COA Doc:</strong> {app.coaRegistration && app.coaRegistration.startsWith('http') ? (
                        <div className="inline-flex gap-2 ml-1">
                          <span className="text-green-700 font-bold">Uploaded</span>
                          <span className="text-gray-300">|</span>
                          <a href={`/document-preview?url=${encodeURIComponent(app.coaRegistration)}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Preview</a>
                          <span className="text-gray-300">|</span>
                          <a href={`/api/download?url=${encodeURIComponent(app.coaRegistration)}`} className="text-blue-600 hover:underline">Download</a>
                        </div>
                      ) : 'N/A'}
                    </div>
                    <div>
                      <strong>Aadhar:</strong> {app.aadhar && app.aadhar.startsWith('http') ? (
                        <div className="inline-flex gap-2 ml-1">
                          <span className="text-green-700 font-bold">Uploaded</span>
                          <span className="text-gray-300">|</span>
                          <a href={`/document-preview?url=${encodeURIComponent(app.aadhar)}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Preview</a>
                          <span className="text-gray-300">|</span>
                          <a href={`/api/download?url=${encodeURIComponent(app.aadhar)}`} className="text-blue-600 hover:underline">Download</a>
                        </div>
                      ) : (app.aadhar || 'N/A')}
                    </div>
                    <div>
                      <strong>PAN:</strong> {app.panCard && app.panCard.startsWith('http') ? (
                        <div className="inline-flex gap-2 ml-1">
                          <span className="text-green-700 font-bold">Uploaded</span>
                          <span className="text-gray-300">|</span>
                          <a href={`/document-preview?url=${encodeURIComponent(app.panCard)}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Preview</a>
                          <span className="text-gray-300">|</span>
                          <a href={`/api/download?url=${encodeURIComponent(app.panCard)}`} className="text-blue-600 hover:underline">Download</a>
                        </div>
                      ) : (app.panCard || 'N/A')}
                    </div>
                    <div>
                      <strong>Degree:</strong> {app.academicDegree && app.academicDegree.startsWith('http') ? (
                        <div className="inline-flex gap-2 ml-1">
                          <span className="text-green-700 font-bold">Uploaded</span>
                          <span className="text-gray-300">|</span>
                          <a href={`/document-preview?url=${encodeURIComponent(app.academicDegree)}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Preview</a>
                          <span className="text-gray-300">|</span>
                          <a href={`/api/download?url=${encodeURIComponent(app.academicDegree)}`} className="text-blue-600 hover:underline">Download</a>
                        </div>
                      ) : (app.academicDegree || 'N/A')}
                    </div>
                  </div>
                </div>
                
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
                  <Clock size={12} /> Applied on: {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : 'N/A'}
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

      <ConfirmDialog
        open={!!confirmAction}
        title={
          confirmAction?.type === "delete"
            ? "Delete Application"
            : confirmAction?.type === "approve"
              ? "Approve Application"
              : "Reject Application"
        }
        message={actionError || confirmCopy}
        confirmLabel={
          confirmAction?.type === "delete"
            ? "Delete"
            : confirmAction?.type === "approve"
              ? "Approve"
              : "Reject"
        }
        variant={confirmAction?.type === "approve" ? "default" : "danger"}
        isLoading={isUpdating}
        onConfirm={runConfirmedAction}
        onCancel={() => {
          setConfirmAction(null);
          setActionError("");
        }}
      />
    </div>
  );
}
