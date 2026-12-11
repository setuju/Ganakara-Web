import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://ganakara-api.onrender.com'
    : 'http://localhost:3001');

/**
 * Sync OAuth user to internal DB. Returns the internal UUID.
 * Idempotent — SELECT by email, INSERT if not found.
 * Throws on failure (block login rather than serve broken session).
 */
async function syncUserToInternalDB(params: {
  email: string;
  name?: string | null;
  image?: string | null;
}): Promise<string> {
  const secret = process.env.API_USER_SIGNING_SECRET;
  if (!secret) {
    throw new Error('API_USER_SIGNING_SECRET not configured on Web');
  }

  const res = await fetch(`${API_URL}/internal/users/sync`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-internal-secret': secret,
    },
    body: JSON.stringify({
      email: params.email,
      name: params.name ?? null,
      image: params.image ?? null,
    }),
  });

  if (!res.ok) {
    let reason = `HTTP ${res.status}`;
    try {
      const body = (await res.json()) as { error?: string };
      if (body.error) reason = body.error;
    } catch {
      // ignore non-JSON
    }
    throw new Error(`user_sync_failed: ${reason}`);
  }

  const data = (await res.json()) as { id?: string };
  if (!data.id) {
    throw new Error('user_sync_failed: missing id in response');
  }
  return data.id;
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID || '',
      clientSecret: process.env.GITHUB_SECRET || '',
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Handle manual session update (e.g. profile edit)
      if (trigger === 'update' && session) {
        if (session.name) token.name = session.name;
        if (session.image) token.picture = session.image;
        return token;
      }

      // Sync on fresh signin (user present) or if internalUserId missing
      // (e.g. token predates this feature — force re-sync on next request).
      if (user?.email && !token.internalUserId) {
        const internalId = await syncUserToInternalDB({
          email: user.email,
          name: user.name,
          image: user.image,
        });
        token.internalUserId = internalId;
        token.id = internalId;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.internalUserId as string) || (token.id as string);
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
