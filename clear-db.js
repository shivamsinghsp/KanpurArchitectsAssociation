require('dotenv').config({ path: '.env.local' });
const mongoose = require('mongoose');

async function clearArchitects() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');
  
  const Architect = require('./src/models/Architect').default || require('./src/models/Architect');
  
  const result = await Architect.deleteMany({});
  console.log(`Deleted ${result.deletedCount} architects.`);
  
  await mongoose.disconnect();
}

clearArchitects().catch(console.error);
