"use client";

import { ArrowRight, Zap } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 p-2 text-white shadow-lg shadow-indigo-950/40">
            <Zap className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Praise Board</p>
            <p className="text-xs text-slate-400">Support independent transit info</p>
          </div>
        </div>

        <a
          href="#tip-form"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-violet-400/60 hover:bg-violet-500/10"
        >
          Start supporting
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}
