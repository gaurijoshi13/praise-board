"use client";

import { motion } from "framer-motion";
import { Clock3, ShieldCheck, Wallet } from "lucide-react";
import { formatEther } from "viem";

type SupporterCardProps = {
  supporter: string;
  amount: bigint;
  note: string;
  timestamp: bigint;
};

function relativeTime(timestamp: bigint) {
  const deltaSeconds = Math.max(1, Math.floor((Date.now() / 1000) - Number(timestamp)));

  if (deltaSeconds < 60) return `${deltaSeconds} seconds ago`;
  if (deltaSeconds < 3600) return `${Math.floor(deltaSeconds / 60)} minutes ago`;
  if (deltaSeconds < 86400) return `${Math.floor(deltaSeconds / 3600)} hours ago`;
  return `${Math.floor(deltaSeconds / 86400)} days ago`;
}

export function SupporterCard({ supporter, amount, note, timestamp }: SupporterCardProps) {
  const avatar = `https://api.dicebear.com/9.x/identicon/svg?seed=${supporter}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-xl shadow-slate-950/20 backdrop-blur"
    >
      <div className="flex items-start gap-3">
        <img src={avatar} alt="Wallet avatar" className="h-12 w-12 rounded-full border border-white/10" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{supporter.slice(0, 6)}...{supporter.slice(-4)}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                <Clock3 className="h-3.5 w-3.5" />
                {relativeTime(timestamp)}
              </div>
            </div>
            <div className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] text-emerald-100">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-emerald-200">
            <Wallet className="h-4 w-4" />
            {formatEther(amount)} ETH
          </div>

          <p className="mt-3 text-sm text-slate-200">{note}</p>
        </div>
      </div>
    </motion.article>
  );
}
