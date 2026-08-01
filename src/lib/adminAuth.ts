import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "cc_admin_session";

function expectedToken() {
  const secret = process.env.NEXTAUTH_SECRET || "dev-secret";
  const password = process.env.ADMIN_PASSWORD || "";
  return crypto.createHmac("sha256", secret).update(password).digest("hex");
}

export function checkAdminPassword(input: string) {
  return input.length > 0 && input === process.env.ADMIN_PASSWORD;
}

export function setAdminSession() {
  cookies().set(COOKIE_NAME, expectedToken(), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14 // 2 weeks
  });
}

export function clearAdminSession() {
  cookies().delete(COOKIE_NAME);
}

export function isAdminAuthed() {
  const cookie = cookies().get(COOKIE_NAME)?.value;
  if (!cookie || !process.env.ADMIN_PASSWORD) return false;
  return cookie === expectedToken();
}
