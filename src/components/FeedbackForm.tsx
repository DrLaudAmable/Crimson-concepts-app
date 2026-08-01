"use client";

import { useState } from "react";

export default function FeedbackForm({ projectId, projectTitle }: { projectId?: string; projectTitle?: string }) {
  const [rating, setRating] = useState(4);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function submit() {
    if (!comment.trim()) return;
    setStatus("sending");
    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comment, projectId })
    });
    setStatus("sent");
    setComment("");
  }

  return (
    <div>
      <h3 className="text-sm font-semibold text-muted mb-3">
        Rate your {projectTitle ?? "project"}
      </h3>
      <div className="flex gap-2 mb-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} onClick={() => setRating(i)} aria-label={`${i} star`}>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill={i <= rating ? "#a4293a" : "none"}
              stroke={i <= rating ? "#a4293a" : "#ece4d8"}
              strokeWidth="1.4"
            >
              <path
                d="M12 2.5l2.9 6.3 6.7.7-5 4.7 1.4 6.8L12 17.7 5.9 21l1.4-6.8-5-4.7 6.7-.7z"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ))}
      </div>
      <textarea
        className="input-field min-h-[110px] resize-none"
        placeholder="Tell us about your experience — what stood out, what we could do better…"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={submit} disabled={status === "sending"} className="pill-btn-crimson w-full mt-4">
        {status === "sent" ? "Thank you!" : status === "sending" ? "Sending…" : "Submit Feedback"}
      </button>
    </div>
  );
}
