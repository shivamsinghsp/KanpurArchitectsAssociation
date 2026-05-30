import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Architect from '@/models/Architect';
import { comparePassword, signToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    await connectToDatabase();
    
    // Find the architect by email
    const architect = await Architect.findOne({ email });
    
    if (!architect || !architect.password) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, architect.password);
    
    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Create JWT Token
    const token = await signToken({
      id: architect._id.toString(),
      email: architect.email,
      role: 'architect'
    });

    const cookieStore = await cookies();
    cookieStore.set('architect-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return NextResponse.json({ success: true, message: 'Logged in successfully' });

  } catch (error) {
    console.error('Architect login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
