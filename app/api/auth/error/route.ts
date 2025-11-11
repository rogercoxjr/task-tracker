import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const error = searchParams.get('error');

  // Redirect to login page with error
  return NextResponse.redirect(new URL(`/login?error=${error || 'AuthError'}`, request.url));
}