import { NextAuthOptions, Session, User } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import CredentialsProvider from 'next-auth/providers/credentials';
import { verifyPassword } from '@/models/user.model';

// Extend NextAuth types
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      username: string;
      email: string;
      role: 'PARENT' | 'CHILD';
    };
  }

  interface User {
    id: string;
    username: string;
    email: string;
    role: 'PARENT' | 'CHILD';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    username: string;
    email: string;
    role: 'PARENT' | 'CHILD';
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        const user = await verifyPassword(
          credentials.username,
          credentials.password
        );

        if (!user) {
          return null;
        }

        // Return user with all required fields
        return {
          id: user.id,
          email: user.email,
          name: user.username, // NextAuth expects 'name' field
          username: user.username,
          role: user.role,
        } as any;
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user }) {
      // On signin, add custom fields to token
      if (user) {
        token.id = user.id;
        token.username = (user as any).username;
        token.email = user.email || '';
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      // Add custom fields to session from token
      if (session?.user) {
        session.user.id = token.id as string;
        session.user.username = token.username as string;
        session.user.email = token.email as string;
        session.user.role = token.role as 'PARENT' | 'CHILD';
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};