/**
 * One-time migration:
 * Older records stored COA numbers in `coaRegistration` (plain text like "CA/2017/88909").
 * Move those into `coaNumber` and clear `coaRegistration` so it can hold document URLs.
 *
 * Run: node scripts/migrate-coa-numbers.js
 */
require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

function isHttpUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim());
}

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection('architects');

  const cursor = col.find({
    coaRegistration: { $exists: true, $nin: [null, ''] },
  });

  let migrated = 0;
  let skippedHttp = 0;
  let skippedEmpty = 0;

  while (await cursor.hasNext()) {
    const doc = await cursor.next();
    const reg = typeof doc.coaRegistration === 'string' ? doc.coaRegistration.trim() : '';

    if (!reg) {
      skippedEmpty += 1;
      continue;
    }

    if (isHttpUrl(reg)) {
      skippedHttp += 1;
      // If coaNumber empty, leave document URL alone
      continue;
    }

    const update = {
      $set: {
        coaNumber: doc.coaNumber && String(doc.coaNumber).trim() ? doc.coaNumber : reg,
        coaRegistration: '',
      },
    };

    await col.updateOne({ _id: doc._id }, update);
    migrated += 1;
    console.log(`Migrated ${doc.name}: ${reg}`);
  }

  console.log({ migrated, skippedHttp, skippedEmpty });
  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
