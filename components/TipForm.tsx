"use client";

import { useState } from "react";
import { useAccount, useChainId, usePublicClient, useWalletClient } from "wagmi";
import { sepolia } from "wagmi/chains";
import { parseEther, type Address } from "viem";
import { ArrowUpRight, CircleDollarSign, SendHorizonal } from "lucide-react";

const PRAISE_BOARD_ABI = [
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "supporter", type: "address" },
      { indexed: false, internalType: "uint256", name: "amount", type: "uint256" },
      { indexed: false, internalType: "string", name: "note", type: "string" },
      { indexed: false, internalType: "uint256", name: "timestamp", type: "uint256" },
    ],
    name: "Tipped",
    type: "event",
  },
] as const;

const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_PRAISE_BOARD_ADDRESS ||
  "0x0000000000000000000000000000000000000000") as Address;

export function TipForm() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState("0.01");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });

  const noteLength = note.length;
  const isSepolia = chainId === sepolia.id;
  const isReady = isConnected && isSepolia && !pending;

  const sendTip = async () => {
    if (!address || !walletClient || !publicClient || !isReady) {
      return;
    }

    setPending(true);
    setStatus({ type: "idle", message: "" });

    try {
      const value = parseEther(amount);
      const txHash = await walletClient.writeContract({
        address: CONTRACT_ADDRESS,
        abi: PRAISE_BOARD_ABI,
        functionName: "tip",
        args: [note],
        value,
      });

      const receipt = await publicClient.waitForTransactionReceipt({ hash: txHash });

      if (receipt.status === "success") {
        setStatus({ type: "success", message: "Tip sent successfully on Sepolia." });
        setNote("");
        setAmount("0.01");
      } else {
        setStatus({ type: "error", message: "Transaction reverted on-chain." });
      }
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "code" in error) {
        const errorCode = (error as { code?: number }).code;
        if (errorCode === 4001) {
          setStatus({ type: "error", message: "MetaMask request rejected." });
        } else if (
          "shortMessage" in error &&
          typeof (error as { shortMessage?: string }).shortMessage === "string"
        ) {
          setStatus({ type: "error", message: (error as { shortMessage: string }).shortMessage });
        } else {
          setStatus({ type: "error", message: "Transaction failed. Please check your wallet and network." });
        }
      } else {
        setStatus({ type: "error", message: "Unexpected wallet error." });
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-slate-950/75 p-5 shadow-[0_20px_60px_-30px_rgba(59,130,246,0.55)] backdrop-blur">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Tip form</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Send a tip</h2>
        </div>
        <div className="rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-sm text-violet-100">
          {noteLength}/200
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm text-slate-300">
          ETH amount
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/90 px-3 py-2">
            <CircleDollarSign className="h-4 w-4 text-emerald-300" />
            <input
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              type="number"
              min="0"
              step="0.001"
              className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </label>

        <label className="block text-sm text-slate-300">
          Note
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value.slice(0, 200))}
            rows={5}
            maxLength={200}
            placeholder="Share a thank-you note with the builder"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/90 px-3 py-2 text-white outline-none placeholder:text-slate-500"
          />
        </label>

        <button
          type="button"
          disabled={!isReady}
          onClick={sendTip}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-lime-300 to-cyan-300 px-4 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-950/40 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizonal className="h-4 w-4" />
          {pending ? "Sending..." : "Tip on Sepolia"}
        </button>

        {status.type !== "idle" ? (
          <div
            className={`rounded-2xl border px-4 py-3 text-sm ${
              status.type === "success"
                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
                : "border-rose-400/30 bg-rose-500/10 text-rose-100"
            }`}
          >
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4" />
              {status.message}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
