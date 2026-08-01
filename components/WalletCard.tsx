"use client";

import { Copy, ExternalLink, ShieldCheck, Wifi } from "lucide-react";

export function WalletCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-slate-950/30">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Wallet</p>
          <p className="mt-2 text-lg font-semibold text-white">0xA1...9F2C</p>
        </div>
        <div className="rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs text-violet-100">
          Connected
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm text-slate-200">
          <div className="flex items-center gap-2 text-slate-400">
            <Wifi className="h-4 w-4" />
            Network
          </div>
          <p className="mt-2 font-medium text-white">Sepolia</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-sm text-slate-200">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-4 w-4" />
            Owner
          </div>
          <p className="mt-2 font-medium text-white">Verified</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:border-violet-400/60">
          <Copy className="h-4 w-4" />
          Copy address
        </button>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:border-cyan-400/60">
          <ExternalLink className="h-4 w-4" />
          View on Etherscan
        </button>
      </div>
    </div>
  );
}
