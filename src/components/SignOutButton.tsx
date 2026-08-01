"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: "/login" })} className="text-crimson-dark text-sm font-semibold">
      Sign Out
    </button>
  );
}
