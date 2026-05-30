import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const secretKey = process.env.JWT_SECRET || "default_secret_key";
const encodedKey = new TextEncoder().encode(secretKey);

export async function verifyAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin-token")?.value;

  if (!token) {
    throw new Error("Unauthorized: No token provided");
  }

  try {
    await jwtVerify(token, encodedKey);
    return true;
  } catch (error) {
    throw new Error("Unauthorized: Invalid or expired token");
  }
}

export async function verifyArchitectAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("architect-token")?.value;

  if (!token) {
    throw new Error("Unauthorized: No token provided");
  }

  try {
    const verified = await jwtVerify(token, encodedKey);
    return verified.payload;
  } catch (error) {
    throw new Error("Unauthorized: Invalid or expired token");
  }
}

import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function signToken(payload: any) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("24h")
    .sign(encodedKey);
}
