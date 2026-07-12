'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import Link from 'next/link';

function PreviewContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get('url');
  const [imgError, setImgError] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  if (!url || !url.includes('res.cloudinary.com')) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Document URL</h1>
          <p className="text-gray-400">No valid Cloudinary document URL was provided.</p>
          <Link href="/admin" className="mt-6 inline-block text-blue-400 hover:underline">← Back to Admin</Link>
        </div>
      </div>
    );
  }

  const isPdf = url.toLowerCase().endsWith('.pdf');
  const fileName = url.split('/').pop()?.split('?')[0] || 'document';

  // For PDFs: We proxy the Cloudinary URL through our own API to strip 
  // 'Content-Disposition: attachment' headers and force inline browser rendering.
  // This is far more reliable than Google Docs Viewer and works with internal networks.
  const proxyUrl = `/api/proxy-document?url=${encodeURIComponent(url)}`;

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex flex-col">
      {/* Top bar */}
      <div className="bg-[#2a2a2a] border-b border-white/10 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => window.close()} className="text-gray-400 hover:text-white text-sm transition-colors">
            ✕ Close
          </button>
          <span className="text-white/30">|</span>
          <span className="text-gray-300 text-sm font-mono truncate max-w-[400px]">{fileName}</span>
          <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-gray-400 uppercase">
            {isPdf ? 'PDF' : 'Image'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Open Original ↗
          </a>
          <a 
            href={`/api/download?url=${encodeURIComponent(url)}`}
            className="text-sm bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-lg transition-colors"
          >
            ⬇ Download
          </a>
        </div>
      </div>

      {/* Document viewer */}
      <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
        {isPdf ? (
          <div className="w-full h-full flex flex-col items-center">
            {!iframeError ? (
              <iframe
                src={proxyUrl}
                className="w-full max-w-5xl flex-1 rounded-lg border border-white/10 bg-white"
                style={{ minHeight: 'calc(100vh - 120px)' }}
                title="Document Preview"
                onError={() => setIframeError(true)}
              />
            ) : (
              <div className="text-center text-white">
                <p className="text-lg mb-4">Unable to preview this PDF inline.</p>
                <a 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl transition-colors"
                >
                  Open PDF Directly ↗
                </a>
              </div>
            )}
          </div>
        ) : (
          /* Image preview */
          <div className="flex items-center justify-center w-full h-full">
            {!imgError ? (
              <img
                src={url}
                alt="Document Preview"
                className="max-w-full max-h-[calc(100vh-100px)] object-contain rounded-lg shadow-2xl"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="text-center text-white">
                <p className="text-lg mb-4">Unable to load this image.</p>
                <a 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl transition-colors"
                >
                  Open Image Directly ↗
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function DocumentPreviewPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <div className="text-white text-lg animate-pulse">Loading document preview...</div>
      </div>
    }>
      <PreviewContent />
    </Suspense>
  );
}
