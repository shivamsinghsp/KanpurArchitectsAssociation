import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import { OTPSession } from '@/lib/db/models/OTPSession';
import { User } from '@/lib/db/models/User';
import { Architect } from '@/lib/db/models/Architect';
import { apiSuccess, apiError, AppError } from '@/lib/utils/api-response';
import { signJWT } from '@/lib/utils/jwt';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { phone, otp } = await req.json();

    if (!phone || !otp) {
      throw new AppError('Phone and OTP are required', 400);
    }

    await connectDB();

    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');

    const session = await OTPSession.findOne({
      phone,
      otpHash: hashedOTP,
      expiresAt: { $gte: new Date() },
      isUsed: false,
    });

    if (!session) {
      // Find the latest valid unused session for this phone to increment attempts
      await OTPSession.findOneAndUpdate(
        { phone, isUsed: false, expiresAt: { $gte: new Date() } },
        { $inc: { attempts: 1 } },
        { sort: { createdAt: -1 } }
      );
      throw new AppError('Invalid or expired OTP', 400);
    }

    if (session.attempts >= 3) {
      throw new AppError('Max attempts exceeded. Please request a new OTP.', 429);
    }

    session.isUsed = true;
    await session.save();

    // Find or create user
    let user = await User.findOne({ phone });
    if (!user) {
      user = await User.create({ phone, role: 'user' });
    }

    // Check if phone belongs to an active architect
    const architect = await Architect.findOne({ phone, isActive: true });
    if (architect && user.role !== 'architect') {
      user.role = 'architect';
      user.architectId = architect._id;
      await user.save();
    }

    const token = await signJWT({
      userId: user._id,
      role: user.role,
      architectId: user.architectId,
    });

    const response = apiSuccess({
      user: {
        id: user._id,
        role: user.role,
        phone: user.phone,
      },
    });

    // Set HTTP-only cookie
    response.cookies.set({
      name: 'user-token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    return apiError(error);
  }
}
