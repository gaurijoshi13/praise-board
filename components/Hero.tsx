"use client";

import { motion } from "framer-motion";
import { ArrowDown, CircleDollarSign, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-sm text-violet-100">
            <Sparkles className="h-4 w-4" />
            Decentralized support for commuters
          </div>

          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Support Independent Transit Information
            </h1>
            <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
              Commuters can support Ifeoma directly with Ethereum, funding better transit information and a more dependable rider experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#tip-form"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:scale-[1.02]"
            >
              Connect Wallet
              <ArrowDown className="h-4 w-4" />
            </a>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
              <CircleDollarSign className="h-4 w-4 text-emerald-300" />
              Powered by Sepolia + MetaMask
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/90 p-6 shadow-[0_20px_80px_-30px_rgba(99,102,241,0.65)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.28),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.28),_transparent_32%)]" />
          <div className="relative space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-300">Live support activity</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-3xl font-semibold text-white">1.42 ETH</span>
                <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-200">Live</span>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-sm text-slate-400">Today</p>
                <p className="mt-2 text-xl font-semibold text-white">12 supporters</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-sm text-slate-400">Network</p>
                <p className="mt-2 text-xl font-semibold text-white">Sepolia</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
