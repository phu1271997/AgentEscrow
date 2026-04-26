'use client'

import { useState } from "react";
import { Wallet } from "lucide-react";
import { useAgentEscrow } from "@/components/app-state-provider";
import { formatAddress } from "@/lib/utils";

export function WalletButton() {
  const { connectWallet, walletAddress, walletMode } = useAgentEscrow();
  const [loading, setLoading] = useState(false);

  async function handleConnect() {
    setLoading(true);

    try {
      await connectWallet();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleConnect}
      className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#63f2d5,#42c5ff)] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-110"
    >
      <Wallet className="h-4 w-4" />
      {loading
        ? "Connecting..."
        : walletAddress
          ? `${walletMode === "browser" ? "Wallet" : "Demo"} ${formatAddress(walletAddress)}`
          : "Connect Wallet"}
    </button>
  );
}
