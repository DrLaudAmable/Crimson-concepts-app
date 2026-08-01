import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");

  const seenOnboarding = cookies().get("cc_onboarded");
  redirect(seenOnboarding ? "/login" : "/welcome");
}
