import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { sendPasswordResetEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    await connectToDatabase();

    const architect = await Architect.findOne({ email: email.toLowerCase().trim() });

    if (!architect) {
      // For security, don't reveal if email exists or not
      return NextResponse.json({
        success: true,
        message: 'If an account with that email exists, a password reset link has been sent.',
      });
    }

    // Generate a secure random token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    // Save the hashed token and expiry (1 hour) to the architect record
    architect.resetPasswordToken = hashedToken;
    architect.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await architect.save();

    // Build the reset link
    let baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `${req.headers.get('x-forwarded-proto') || 'http'}://${req.headers.get('host')}`;
    
    // Fix for local development testing on mobile devices
    if (process.env.NODE_ENV !== 'production' && baseUrl.includes('localhost')) {
      baseUrl = baseUrl.replace('localhost', '192.168.1.49');
    }
    
    const resetLink = `${baseUrl}/reset-password?token=${resetToken}`;

    // Send the email
    const emailSent = await sendPasswordResetEmail(architect.email as string, architect.name, resetLink);

    if (!emailSent) {
      return NextResponse.json({ error: 'Failed to send email. Please try again later.' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'If an account with that email exists, a password reset link has been sent.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
