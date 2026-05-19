import { NextResponse } from 'next/server';

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
  }
}

export function apiSuccess(data: any, status = 200) {
  return NextResponse.json(
    { success: true, data },
    { status }
  );
}

export function apiError(error: any, status?: number) {
  const message = error instanceof AppError ? error.message : (error?.message || 'Internal server error');
  const statusCode = error instanceof AppError ? error.statusCode : (status || 500);
  
  if (statusCode === 500) {
    console.error('[API Error]', error);
  }
  
  return NextResponse.json(
    { success: false, message },
    { status: statusCode }
  );
}
