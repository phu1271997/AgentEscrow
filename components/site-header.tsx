import Link from "next/link";
import { Layers3 } from "lucide-react";
import { WalletButton } from "@/components/wallet-button";

export function SiteHeader() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[1.7rem] border border-white/8 bg-[rgba(8,20,38,0.74)] px-5 py-4 backdrop-blur">
      <Link href="/" className="flex items-center gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <Layers3 className="h-5 w-5 text-[var(--mint)]" />
        </div>
        <div>
          <p className="font-heading text-lg font-semibold text-white">AgentEscrow</p>
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            On-chain AI Work Verification
          </p>
        </div>
      </Link>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--mint)]"
        >
          Dashboard
        </Link>
        <Link
          href="/create"
          className="rounded-full border border-white/10 bg-white/4 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--mint)]"
        >
          Create Task
        </Link>
        <WalletButton />
      </div>
    </header>
  );
}
