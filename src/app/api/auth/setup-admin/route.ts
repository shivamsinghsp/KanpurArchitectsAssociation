import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Admin from "@/models/Admin";
import { hashPassword } from "@/lib/auth";

// Temporary route to create the first admin
// In production, you would delete this or protect it
export async function GET(req: Request) {
  try {
    await connectToDatabase();

    const adminExists = await Admin.findOne();
    if (adminExists) {
      return NextResponse.json({ error: "Admin already exists" }, { status: 400 });
    }

    // Default admin credentials
    const passwordHash = await hashPassword("admin123");
    
    await Admin.create({
      username: "admin",
      passwordHash,
    });

    return NextResponse.json({ 
      success: true, 
      message: "Admin created successfully! Username: admin, Password: admin123" 
    }, { status: 200 });
  } catch (error) {
    console.error("Setup Admin Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
