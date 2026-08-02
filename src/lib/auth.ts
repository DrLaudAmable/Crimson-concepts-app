import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    name: "Client Login",
    credentials: {
      email: { label: "Email", type: "text" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) return null;

      const client = await prisma.client.findUnique({
        where: { email: credentials.email.toLowerCase().trim() }
      });
      if (!client) throw new Error("INVALID_CREDENTIALS");

      const valid = await bcrypt.compare(credentials.password, client.passwordHash);
      if (!valid) throw new Error("INVALID_CREDENTIALS");

      if (!client.isActive) throw new Error("PENDING_APPROVAL");

      return { id: client.id, name: client.name, email: client.email };
    }
  })
];

// Google sign-in only offered once real OAuth credentials are configured —
// see .env.example for setup steps.
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
  );
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login"
  },
  providers,
  callbacks: {
    async signIn({ user, account }) {
      // Credentials sign-in already fully validated (and isActive-checked)
      // inside authorize() above — nothing more to do here.
      if (account?.provider !== "google") return true;
      if (!user.email) return false;

      const email = user.email.toLowerCase().trim();
      let client = await prisma.client.findUnique({ where: { email } });

      if (!client) {
        // First time signing in with Google — create a pending account.
        // A random unusable password hash, since they'll only ever sign
        // in via Google, not email/password.
        const placeholderHash = await bcrypt.hash(randomUUID(), 10);
        client = await prisma.client.create({
          data: {
            name: user.name || email.split("@")[0],
            email,
            passwordHash: placeholderHash,
            isActive: false
          }
        });
      }

      if (!client.isActive) {
        // Block sign-in but send them somewhere that explains why,
        // instead of the generic NextAuth error page.
        return "/login?pending=1";
      }

      // Make the id NextAuth carries forward match our Client.id, not
      // Google's account id, so jwt/session below resolve correctly.
      user.id = client.id;
      return true;
    },
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as { id?: string }).id = token.id as string;
      return session;
    }
  },
  secret: process.env.NEXTAUTH_SECRET
};
