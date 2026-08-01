import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import SubpageHeader from "@/components/SubpageHeader";
import ReferralCopyBox from "@/components/ReferralCopyBox";

export default async function ReferPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const baseUrl = process.env.NEXTAUTH_URL || "https://crimsonmoments.com";
  const referralLink = `${baseUrl}/login?ref=${userId.slice(0, 8)}`;

  return (
    <div>
      <SubpageHeader eyebrow="Account" title="Refer a Friend" />
      <div className="px-6">
        <p className="text-sm text-muted mb-6 leading-relaxed">
          Know someone planning a wedding, shoot, or event? Share your link — when they book with
          Crimson Concepts, we'll make sure your studio knows it came from you.
        </p>
        <ReferralCopyBox referralLink={referralLink} />
      </div>
    </div>
  );
}
