import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import FeedbackForm from "@/components/FeedbackForm";

export default async function FeedbackPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;

  const [project, pastFeedback] = await Promise.all([
    prisma.project.findFirst({ where: { clientId: userId }, orderBy: { createdAt: "desc" } }),
    prisma.feedback.findMany({ where: { clientId: userId }, orderBy: { createdAt: "desc" } })
  ]);

  return (
    <div>
      <header className="pt-16 pb-5 px-6">
        <div className="text-[11px] font-mono text-crimson font-medium mb-1">We'd love to hear from you</div>
        <h1 className="font-display text-2xl">Feedback</h1>
      </header>

      <div className="px-6">
        <h3 className="text-sm font-semibold text-muted mb-3">Loved working with us?</h3>
        <p className="text-xs text-muted mb-3 leading-relaxed">
          A public review helps other couples and clients find us — it means a lot.
        </p>
        <div className="grid grid-cols-3 gap-2.5 mb-8">
          <ReviewLink href={process.env.GOOGLE_REVIEW_URL} label="Google" />
          <ReviewLink href={process.env.APPLE_REVIEW_URL} label="Apple" />
          <ReviewLink href={process.env.BING_REVIEW_URL} label="Bing" />
        </div>

        <h3 className="text-sm font-semibold text-muted mb-3">Send Private Feedback</h3>
        <FeedbackForm projectId={project?.id} projectTitle={project?.title} />

        {pastFeedback.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-muted mt-8 mb-3">Your Past Feedback</h3>
            {pastFeedback.map((f) => (
              <div key={f.id} className="card p-4 mb-3">
                <div className="text-crimson text-xs mb-2">{"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)}</div>
                <p className="text-xs text-muted leading-relaxed mb-2">&ldquo;{f.comment}&rdquo;</p>
                <div className="text-[10px] font-mono text-muted">
                  {f.createdAt.toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function ReviewLink({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return (
      <div className="card py-3.5 flex flex-col items-center gap-1 opacity-40">
        <span className="text-xs font-semibold">{label}</span>
        <span className="text-[9px] text-muted">Not set up</span>
      </div>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="card py-3.5 flex flex-col items-center gap-1">
      <span className="text-xs font-semibold">{label}</span>
      <span className="text-[9px] text-crimson">Leave a review ↗</span>
    </a>
  );
}
