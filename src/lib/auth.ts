import { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login"
  },
  providers: [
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
        if (!client) return null;
        if (!client.isActive) return null;

        const valid = await bcrypt.compare(credentials.password, client.passwordHash);
        if (!valid) return null;

        return { id: client.id, name: client.name, email: client.email };
      }
    })
  ],
  callbacks: {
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
