import { connectToDatabase } from "./src/lib/db";
import Architect from "./src/models/Architect";
import mongoose from "mongoose";

async function clearArchitects() {
  await connectToDatabase();
  console.log("Connected to DB");
  
  const result = await Architect.deleteMany({});
  console.log(`Deleted ${result.deletedCount} architects.`);
  
  await mongoose.disconnect();
}

clearArchitects().catch(console.error);
