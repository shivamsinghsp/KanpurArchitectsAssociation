/**
 * Clear legacy Cloudinary verification URL fields from architects.
 * GridFS (`verificationDocuments`) is now the source of truth.
 * Does NOT touch profile/project Cloudinary images.
 *
 * Run: node scripts/clear-legacy-cloudinary-docs.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection('architects');

  const result = await col.updateMany(
    {},
    [
      {
        $set: {
          aadhar: {
            $cond: [
              { $regexMatch: { input: { $ifNull: ['$aadhar', ''] }, regex: '^https?://', options: 'i' } },
              '',
              { $ifNull: ['$aadhar', ''] },
            ],
          },
          panCard: {
            $cond: [
              { $regexMatch: { input: { $ifNull: ['$panCard', ''] }, regex: '^https?://', options: 'i' } },
              '',
              { $ifNull: ['$panCard', ''] },
            ],
          },
          academicDegree: {
            $cond: [
              { $regexMatch: { input: { $ifNull: ['$academicDegree', ''] }, regex: '^https?://', options: 'i' } },
              '',
              { $ifNull: ['$academicDegree', ''] },
            ],
          },
          coaRegistration: {
            $cond: [
              { $regexMatch: { input: { $ifNull: ['$coaRegistration', ''] }, regex: '^https?://', options: 'i' } },
              '',
              { $ifNull: ['$coaRegistration', ''] },
            ],
          },
        },
      },
    ]
  );

  console.log({ matched: result.matchedCount, modified: result.modifiedCount });
  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
