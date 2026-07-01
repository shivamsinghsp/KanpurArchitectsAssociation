import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { hashPassword } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json();

    if (!token || !password) {
      return NextResponse.json({ error: 'Token and new password are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters long' }, { status: 400 });
    }

    await connectToDatabase();

    // Hash the incoming token the same way it was stored
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    // Find an architect with a matching token that hasn't expired
    const architect = await Architect.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!architect) {
      return NextResponse.json({
        error: 'Invalid or expired reset link. Please request a new one.',
      }, { status: 400 });
    }

    // Hash the new password and save
    architect.password = await hashPassword(password);
    architect.resetPasswordToken = undefined;
    architect.resetPasswordExpires = undefined;
    await architect.save();

    return NextResponse.json({
      success: true,
      message: 'Password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
