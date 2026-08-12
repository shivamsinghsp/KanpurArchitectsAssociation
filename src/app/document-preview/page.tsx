'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useMemo } from 'react';
import Link from 'next/link';

function PreviewContent() {
  const searchParams = useSearchParams();
  const architectId = searchParams.get('architectId');
  const applicationId = searchParams.get('applicationId');
  const fileId = searchParams.get('fileId');
  const legacyUrl = searchParams.get('url');

  const previewApiUrl = useMemo(() => {
    if (architectId && fileId) {
      return `/api/admin/architects/${architectId}/documents/${fileId}/preview`;
    }
    if (applicationId && fileId) {
      return `/api/admin/applications/${applicationId}/documents/${fileId}/preview`;
    }
    return null;
  }, [architectId, applicationId, fileId]);

  const downloadApiUrl = useMemo(() => {
    if (architectId && fileId) {
      return `/api/admin/architects/${architectId}/documents/${fileId}/download`;
    }
    if (applicationId && fileId) {
      return `/api/admin/applications/${applicationId}/documents/${fileId}/download`;
    }
    return null;
  }, [architectId, applicationId, fileId]);

  if (legacyUrl && !previewApiUrl) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#1a1a1a] flex items-center justify-center text-white px-6">
        <div className="text-center max-w-lg">
          <h1 className="text-2xl font-bold mb-4">Document storage updated</h1>
          <p className="text-gray-400 mb-6">
            Verification documents now use secure MongoDB storage. Please open Preview again from the admin member or application page.
          </p>
          <Link href="/admin/architects" className="inline-block text-blue-400 hover:underline">
            ← Back to Members
          </Link>
        </div>
      </div>
    );
  }

  if (!previewApiUrl || !downloadApiUrl) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#1a1a1a] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Document</h1>
          <p className="text-gray-400">Missing document reference.</p>
          <Link href="/admin" className="mt-6 inline-block text-blue-400 hover:underline">← Back to Admin</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#111]">
      <header className="h-12 shrink-0 bg-[#1f1f1f] border-b border-white/10 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              window.close();
              // Tabs not opened via window.open ignore close(); fall back.
              window.setTimeout(() => {
                if (!window.closed) window.history.back();
              }, 50);
            }}
            className="text-gray-300 hover:text-white text-sm transition-colors shrink-0"
          >
            ✕ Close
          </button>
          <span className="text-white/20">|</span>
          <span className="text-gray-300 text-sm truncate">Verification Document</span>
        </div>
        <a
          href={downloadApiUrl}
          className="shrink-0 text-sm bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-md transition-colors"
        >
          Download
        </a>
      </header>

      <div className="relative flex-1 min-h-0 bg-[#111]">
        <iframe
          src={`${previewApiUrl}#toolbar=1&navpanes=0&view=FitH`}
          className="absolute inset-0 w-full h-full border-0 bg-white"
          title="Document Preview"
        />
      </div>
    </div>
  );
}

export default function DocumentPreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-[100] bg-[#1a1a1a] flex items-center justify-center">
          <div className="text-white text-lg animate-pulse">Loading document preview...</div>
        </div>
      }
    >
      <PreviewContent />
    </Suspense>
  );
}
