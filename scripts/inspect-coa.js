require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const col = mongoose.connection.db.collection('architects');

  const total = await col.countDocuments();
  const withHttp = await col.countDocuments({ coaRegistration: { $regex: '^https?://', $options: 'i' } });
  const withText = await col.countDocuments({
    coaRegistration: { $exists: true, $nin: [null, ''] },
    $nor: [{ coaRegistration: { $regex: '^https?://', $options: 'i' } }],
  });
  const withCoaNumber = await col.countDocuments({ coaNumber: { $exists: true, $nin: [null, ''] } });
  const withAadhar = await col.countDocuments({ aadhar: { $regex: '^https?://', $options: 'i' } });

  console.log({ total, withHttpCoaDoc: withHttp, withTextCoaInRegistration: withText, withCoaNumber, withAadharPdf: withAadhar });

  const sample = await col.findOne(
    { university: { $regex: 'Aayojan', $options: 'i' } },
    { projection: { name: 1, coaNumber: 1, coaRegistration: 1, aadhar: 1, panCard: 1, academicDegree: 1, university: 1 } }
  );
  console.log('aayojan', sample);

  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
