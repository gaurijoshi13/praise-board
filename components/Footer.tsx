"use client";

import { Code2, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-300 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition hover:border-violet-400/60"
          >
            <Code2 className="h-4 w-4" />
            GitHub
          </a>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-200">
            Sepolia
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1">
            <ShieldCheck className="h-3.5 w-3.5 text-violet-300" />
            Built with Next.js, Solidity, wagmi, viem
          </span>
          <span className="text-slate-500">•</span>
          <span>Portfolio-ready Web3 experience</span>
        </div>
      </div>
    </footer>
  );
}
