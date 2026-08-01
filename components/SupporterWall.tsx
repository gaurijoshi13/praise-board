"use client";

import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { decodeEventLog, type Address } from "viem";
import { usePublicClient, useWatchContractEvent } from "wagmi";
import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";
import { SupporterCard } from "@/components/SupporterCard";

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

type TipEntry = {
  supporter: string;
  amount: bigint;
  note: string;
  timestamp: bigint;
};

const wallStore = {
  listeners: new Set<() => void>(),
  tips: [] as TipEntry[],
  setTips(nextTips: TipEntry[]) {
    this.tips = nextTips;
    this.listeners.forEach((listener) => listener());
  },
  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },
  getSnapshot() {
    return this.tips;
  },
};

export function SupporterWall() {
  const publicClient = usePublicClient();
  const tips = useSyncExternalStore(
    wallStore.subscribe.bind(wallStore),
    wallStore.getSnapshot.bind(wallStore),
    wallStore.getSnapshot.bind(wallStore),
  );

  useEffect(() => {
    if (!publicClient) {
      return;
    }

    const fetchInitialLogs = async () => {
      const logs = await publicClient.getLogs({
        address: CONTRACT_ADDRESS,
        event: PRAISE_BOARD_ABI[0],
        fromBlock: BigInt(0),
        toBlock: "latest",
      });

      const decoded = logs.map((log) => {
        const decodedLog = decodeEventLog({
          abi: PRAISE_BOARD_ABI,
          data: log.data,
          topics: log.topics,
        });

        return {
          supporter: decodedLog.args.supporter,
          amount: decodedLog.args.amount,
          note: decodedLog.args.note,
          timestamp: decodedLog.args.timestamp,
        } as TipEntry;
      });

      wallStore.setTips(decoded);
    };

    void fetchInitialLogs();
  }, [publicClient]);

  useWatchContractEvent({
    address: CONTRACT_ADDRESS,
    abi: PRAISE_BOARD_ABI,
    eventName: "Tipped",
    onLogs(logs) {
      const decoded = logs.map((log) => ({
        supporter: log.args.supporter as Address,
        amount: log.args.amount as bigint,
        note: log.args.note as string,
        timestamp: log.args.timestamp as bigint,
      }));

      wallStore.setTips([...decoded, ...wallStore.tips]);
    },
  });

  return (
    <section className="rounded-[32px] border border-white/10 bg-slate-950/65 p-5 shadow-[0_24px_70px_-38px_rgba(129,140,248,0.8)] backdrop-blur">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Live supporter wall</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Community gratitude</h2>
        </div>
      </div>

      {tips.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-center"
        >
          <HeartHandshake className="mx-auto h-8 w-8 text-violet-200" />
          <p className="mt-3 text-lg font-medium text-white">No tips yet</p>
          <p className="mt-2 text-sm text-slate-300">Be the first commuter to say thanks on the wall.</p>
        </motion.div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {tips.map((tip, index) => (
            <SupporterCard key={`${tip.supporter}-${tip.timestamp}-${index}`} {...tip} />
          ))}
        </div>
      )}
    </section>
  );
}
