import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import { OTPSession } from '@/lib/db/models/OTPSession';
import { apiSuccess, apiError, AppError } from '@/lib/utils/api-response';
import crypto from 'crypto';

function generateOTP(): string {
  // Always generates a 6 digit string
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: NextRequest) {
  try {
    const { phone } = await req.json();

    if (!phone || !/^\+?\d{10,15}$/.test(phone)) {
      throw new AppError('Invalid phone number', 400);
    }

    await connectDB();

    // Check rate limit: max 5 OTPs per phone per hour
    const recentCount = await OTPSession.countDocuments({
      phone,
      createdAt: { $gte: new Date(Date.now() - 60 * 60 * 1000) },
    });

    if (recentCount >= 5) {
      throw new AppError('Too many OTP requests. Please try again later.', 429);
    }

    const otp = generateOTP();
    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');

    await OTPSession.create({
      phone,
      otpHash: hashedOTP,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      attempts: 0,
    });

    // In a real scenario, this would call MSG91 or Twilio.
    // For development, we just log it.
    console.log(`[DEV OTP] Send to ${phone}: ${otp}`);

    return apiSuccess({ message: 'OTP sent successfully', expiresIn: 300 }, 200);
  } catch (error) {
    return apiError(error);
  }
}
