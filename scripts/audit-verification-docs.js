/**
 * Audit verification document migration state.
 * Run: node scripts/audit-verification-docs.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;
  const architects = db.collection('architects');
  const applications = db.collection('applications');
  const files = db.collection('verificationDocuments.files');

  const totalArchitects = await architects.countDocuments();
  const withGridFs = await architects.countDocuments({
    $or: [
      { 'verificationDocuments.aadhar.fileId': { $exists: true } },
      { 'verificationDocuments.panCard.fileId': { $exists: true } },
      { 'verificationDocuments.coaRegistration.fileId': { $exists: true } },
      { 'verificationDocuments.academicDegree.fileId': { $exists: true } },
    ],
  });

  const legacyHttp = await architects.countDocuments({
    $or: [
      { aadhar: { $regex: /^https?:\/\//i } },
      { panCard: { $regex: /^https?:\/\//i } },
      { academicDegree: { $regex: /^https?:\/\//i } },
      { coaRegistration: { $regex: /^https?:\/\//i } },
    ],
  });

  const gridFsFiles = await files.countDocuments();
  const appsWithGridFs = await applications.countDocuments({
    $or: [
      { 'verificationDocuments.aadhar.fileId': { $exists: true } },
      { 'verificationDocuments.panCard.fileId': { $exists: true } },
      { 'verificationDocuments.coaRegistration.fileId': { $exists: true } },
      { 'verificationDocuments.academicDegree.fileId': { $exists: true } },
    ],
  });
  const appsLegacyHttp = await applications.countDocuments({
    $or: [
      { aadhar: { $regex: /^https?:\/\//i } },
      { panCard: { $regex: /^https?:\/\//i } },
      { academicDegree: { $regex: /^https?:\/\//i } },
      { coaRegistration: { $regex: /^https?:\/\//i } },
    ],
  });

  // Sample one GridFS-backed architect for integrity
  const sample = await architects.findOne({
    'verificationDocuments.aadhar.fileId': { $exists: true },
  });
  let sampleOk = null;
  if (sample?.verificationDocuments?.aadhar?.fileId) {
    const fileId = sample.verificationDocuments.aadhar.fileId;
    const file = await files.findOne({ _id: fileId });
    sampleOk = {
      architectId: String(sample._id),
      fileId: String(fileId),
      gridFsExists: Boolean(file),
      filename: file?.filename || null,
      length: file?.length || null,
    };
  }

  console.log(
    JSON.stringify(
      {
        architects: { total: totalArchitects, withGridFsDocs: withGridFs, legacyCloudinaryUrls: legacyHttp },
        applications: { withGridFsDocs: appsWithGridFs, legacyCloudinaryUrls: appsLegacyHttp },
        gridFsFiles,
        sampleIntegrity: sampleOk,
      },
      null,
      2
    )
  );

  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
