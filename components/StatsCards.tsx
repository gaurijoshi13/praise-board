"use client";

import { Activity, Clock3, Wallet, Coins } from "lucide-react";

const stats = [
  { label: "Total Supporters", value: "12", icon: Wallet },
  { label: "Total ETH Received", value: "1.42 ETH", icon: Coins },
  { label: "Latest Tip Time", value: "2m ago", icon: Clock3 },
  { label: "Contract Address", value: "0xA1...9F2C", icon: Activity },
];

export function StatsCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/30 backdrop-blur"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-300">{stat.label}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{stat.value}</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-500/25 p-3 text-violet-100">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
