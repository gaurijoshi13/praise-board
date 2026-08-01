"use client";

import { BackgroundEffects } from "@/components/BackgroundEffects";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { StatsCards } from "@/components/StatsCards";
import { SupporterWall } from "@/components/SupporterWall";
import { TipForm } from "@/components/TipForm";
import { WalletCard } from "@/components/WalletCard";
import { WalletConnect } from "@/components/WalletConnect";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <BackgroundEffects />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <StatsCards />

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <WalletConnect />
              <WalletCard />
              <TipForm />
            </div>
            <SupporterWall />
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
