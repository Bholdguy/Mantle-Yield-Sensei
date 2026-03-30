import { motion } from "framer-motion";
import { Wallet, TrendingUp, ChevronRight } from "lucide-react";
import { useAccount, useBalance } from "wagmi";
import { mantle } from "@/lib/wagmi";

const MOCK_HOLDINGS = [
  {
    symbol: "mETH",
    name: "Mantle Staked ETH",
    amount: "2.847",
    valueUsd: 10_961.2,
    apy: 3.4,
    color: "#00ff88",
    surgeBonus: true,
  },
  {
    symbol: "USDY",
    name: "Ondo US Dollar Yield",
    amount: "5,200.00",
    valueUsd: 5_200.0,
    apy: 3.5,
    color: "#fbbf24",
    surgeBonus: false,
  },
  {
    symbol: "MNT",
    name: "Mantle",
    amount: "18,450",
    valueUsd: 15_498.0,
    apy: 18.7,
    color: "#a78bfa",
    surgeBonus: false,
  },
];

const TOTAL_VALUE = MOCK_HOLDINGS.reduce((s, h) => s + h.valueUsd, 0);
const DAILY_EARNINGS = MOCK_HOLDINGS.reduce(
  (s, h) => s + (h.valueUsd * h.apy) / 100 / 365,
  0
);

function fmt(v: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(v);
}

export function ConnectedPortfolio() {
  const { address } = useAccount();

  if (!address) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mt-4"
    >
      {/* Header */}
      <div
        className="rounded-2xl p-5 mb-3"
        style={{
          background: "linear-gradient(135deg, rgba(0,255,136,0.06) 0%, rgba(124,58,237,0.06) 100%)",
          border: "1px solid rgba(0,255,136,0.18)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(0,255,136,0.12)", border: "1px solid rgba(0,255,136,0.25)" }}
            >
              <Wallet size={14} style={{ color: "#00ff88" }} />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Portfolio Balance</p>
              <p className="text-[9px]" style={{ color: "#6b7280" }}>
                {address.slice(0, 6)}…{address.slice(-4)} · Mantle
              </p>
            </div>
          </div>
          <div className="text-right">
            <motion.p
              className="font-display text-lg font-bold text-white leading-none"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {fmt(TOTAL_VALUE)}
            </motion.p>
            <motion.p
              className="text-[10px] font-semibold mt-0.5"
              style={{ color: "#00ff88" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              +{fmt(DAILY_EARNINGS)}/day
            </motion.p>
          </div>
        </div>

        {/* Progress bar — weighted APY */}
        <div
          className="h-1 rounded-full overflow-hidden mb-1"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #00ff88, #7c3aed)",
              boxShadow: "0 0 8px rgba(0,255,136,0.4)",
            }}
            initial={{ width: "0%" }}
            animate={{ width: "71%" }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <div className="flex justify-between">
          <span className="text-[8px] text-muted-foreground">Weighted avg yield</span>
          <span className="text-[8px] font-bold" style={{ color: "#00ff88" }}>
            ~{((MOCK_HOLDINGS.reduce((s,h) => s + h.valueUsd * h.apy, 0)) / TOTAL_VALUE).toFixed(1)}% APY
          </span>
        </div>
      </div>

      {/* Holdings */}
      <div className="space-y-2">
        {MOCK_HOLDINGS.map((holding, i) => (
          <motion.div
            key={holding.symbol}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
            className="flex items-center justify-between p-3 rounded-xl group hover:bg-white/5 transition-colors"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center font-display font-bold text-[10px]"
                style={{
                  background: `${holding.color}15`,
                  border: `1px solid ${holding.color}40`,
                  color: holding.color,
                }}
              >
                {holding.symbol[0]}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-semibold text-white leading-none">{holding.symbol}</p>
                  {holding.surgeBonus && (
                    <span
                      className="text-[8px] font-bold px-1 py-0.5 rounded"
                      style={{ background: "rgba(0,255,136,0.12)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.2)" }}
                    >
                      SURGE
                    </span>
                  )}
                </div>
                <p className="text-[9px] text-muted-foreground mt-0.5">{holding.amount} tokens</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-white">{fmt(holding.valueUsd)}</p>
              <p className="text-[9px] font-medium mt-0.5" style={{ color: holding.color }}>
                +{holding.apy}% APY
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sensei insight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-3 p-3 rounded-xl"
        style={{
          background: "rgba(124,58,237,0.06)",
          border: "1px solid rgba(124,58,237,0.15)",
        }}
      >
        <div className="flex items-start gap-2">
          <TrendingUp size={11} style={{ color: "#a78bfa", marginTop: 2, flexShrink: 0 }} />
          <p className="text-[9px] leading-relaxed" style={{ color: "#9ca3af" }}>
            <span className="text-white font-semibold">Sensei insight:</span> Your mETH is earning Surge rewards. Consider depositing into the CIAN Vault to boost yield from 3.4% → 8–12% while keeping Surge eligibility.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
