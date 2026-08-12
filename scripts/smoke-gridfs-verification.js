/**
 * Smoke-test GridFS verification document storage (no HTTP auth).
 * Creates a tiny PDF, stores it, verifies metadata, deletes it.
 *
 * Run: node scripts/smoke-gridfs-verification.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');
const { GridFSBucket, ObjectId } = require('mongodb');

const PDF = Buffer.from(
  '%PDF-1.1\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n',
  'utf8'
);

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;
  const bucket = new GridFSBucket(db, { bucketName: 'verificationDocuments' });

  const upload = await new Promise((resolve, reject) => {
    const stream = bucket.openUploadStream('smoke-test.pdf', {
      metadata: {
        architectId: 'smoke-test',
        documentType: 'aadhar',
        mimeType: 'application/pdf',
        originalName: 'smoke-test.pdf',
      },
    });
    stream.on('error', reject);
    stream.on('finish', () =>
      resolve({ id: stream.id, length: stream.length })
    );
    stream.end(PDF);
  });

  const files = await bucket.find({ _id: upload.id }).toArray();
  if (!files.length) throw new Error('GridFS file missing after upload');
  if (files[0].length !== PDF.length) throw new Error('Size mismatch');

  const chunks = [];
  await new Promise((resolve, reject) => {
    const download = bucket.openDownloadStream(upload.id);
    download.on('data', (c) => chunks.push(c));
    download.on('error', reject);
    download.on('end', resolve);
  });
  const downloaded = Buffer.concat(chunks);
  if (!downloaded.equals(PDF)) throw new Error('Content mismatch');

  await bucket.delete(upload.id);
  const after = await bucket.find({ _id: upload.id }).toArray();
  if (after.length) throw new Error('Delete failed');

  console.log({
    ok: true,
    fileId: String(upload.id),
    bucket: 'verificationDocuments',
    bytes: PDF.length,
  });
  await mongoose.disconnect();
})().catch(async (e) => {
  console.error(e);
  try {
    await mongoose.disconnect();
  } catch {
    /* ignore */
  }
  process.exit(1);
});
