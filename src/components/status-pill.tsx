const TONES: Record<string, string> = {
  draft: "is-quiet",
  sent: "is-open",
  paid: "is-settled",
  overdue: "is-alert",
  accepted: "is-settled",
  declined: "is-alert",
  expired: "is-quiet",
  converted: "is-settled",
};

export function StatusPill({ status, variant = "mark" }: { status: string; variant?: "mark" | "stamp" }) {
  const tone = TONES[status] ?? "";
  const stamp = variant === "stamp" ? "status-mark--stamp" : "";
  return <span className={`status-mark ${stamp} ${tone}`.trim()}>{status}</span>;
}
