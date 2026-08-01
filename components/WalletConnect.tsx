"use client";

import { useAccount, useChainId, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { injected } from "wagmi/connectors";
import { sepolia } from "wagmi/chains";
import { ArrowRight, Wallet2, Wifi } from "lucide-react";

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  const isSepolia = chainId === sepolia.id;

  const handleConnect = async () => {
    try {
      connect({ connector: injected() });
    } catch (error: unknown) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as { code?: number }).code === 4001
      ) {
        console.error("User rejected the request.");
      }
    }
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_22px_70px_-32px_rgba(99,102,241,0.72)] backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Wallet status</p>
          <div className="mt-2 text-lg font-semibold text-white">
            {isConnected ? address : "Not connected"}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {!isConnected ? (
            <button
              type="button"
              onClick={handleConnect}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 via-orange-300 to-amber-200 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-950/30"
            >
              <Wallet2 className="h-4 w-4" />
              Connect MetaMask
            </button>
          ) : (
            <button
              type="button"
              onClick={() => disconnect()}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-100 transition hover:border-violet-400/60"
            >
              Disconnect
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-200">
        <div className="flex items-center gap-2 text-slate-300">
          <Wifi className="h-4 w-4 text-cyan-300" />
          Network: {isSepolia ? "Sepolia" : `Chain ${chainId}`}
        </div>
        {!isSepolia ? (
          <button
            type="button"
            onClick={() => switchChain({ chainId: sepolia.id })}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-400/60 px-3 py-1.5 text-xs font-semibold text-amber-300"
          >
            Switch to Sepolia
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
