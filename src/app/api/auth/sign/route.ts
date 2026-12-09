import { getServerSession } from 'next-auth';
import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { authOptions } from '@/lib/auth-options';

export async function GET() {
  const secret = process.env.API_USER_SIGNING_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: 'signing_not_configured' },
      { status: 503 }
    );
  }

  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: 'unauthenticated' }, { status: 401 });
  }

  const ts = Math.floor(Date.now() / 1000);
  const message = `${userId}:${ts}`;
  const signature = crypto
    .createHmac('sha256', secret)
    .update(message)
    .digest('base64url');

  return NextResponse.json({
    userId,
    signature,
    timestamp: ts,
    expiresAt: (ts + 240) * 1000,
  });
}
