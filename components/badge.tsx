import type { ReactNode } from "react";

type BadgeTone =
  | "accent"
  | "approved"
  | "revision"
  | "rejected"
  | "open"
  | "submitted"
  | "evaluated"
  | "muted";

const toneClasses: Record<BadgeTone, string> = {
  accent: "border-[rgba(99,242,213,0.3)] bg-[rgba(99,242,213,0.14)] text-[#b8fff0]",
  approved: "border-[rgba(142,255,150,0.28)] bg-[rgba(142,255,150,0.14)] text-[#d7ffd9]",
  revision: "border-[rgba(255,191,109,0.28)] bg-[rgba(255,191,109,0.14)] text-[#ffe4be]",
  rejected: "border-[rgba(255,109,132,0.28)] bg-[rgba(255,109,132,0.14)] text-[#ffc8d2]",
  open: "border-[rgba(66,197,255,0.28)] bg-[rgba(66,197,255,0.12)] text-[#d2efff]",
  submitted: "border-[rgba(99,242,213,0.24)] bg-[rgba(66,197,255,0.08)] text-[#cbfbff]",
  evaluated: "border-[rgba(177,155,255,0.26)] bg-[rgba(177,155,255,0.12)] text-[#ece5ff]",
  muted: "border-[rgba(148,163,184,0.24)] bg-[rgba(148,163,184,0.12)] text-[#d2dae7]",
};

export function Badge({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
