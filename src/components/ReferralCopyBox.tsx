"use client";

import { useState } from "react";

export default function ReferralCopyBox({ referralLink }: { referralLink: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard may be unavailable — fall back silently
    }
  }

  return (
    <div>
      <div className="card p-4 mb-3 flex items-center justify-between gap-3">
        <span className="text-xs font-mono text-muted truncate">{referralLink}</span>
        <button onClick={copy} className="text-xs font-semibold text-crimson flex-shrink-0">
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <button onClick={copy} className="pill-btn w-full">
        {copied ? "Link Copied" : "Copy Referral Link"}
      </button>
    </div>
  );
}
