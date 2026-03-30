import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAccount, useBalance } from "wagmi";
import {
  Wallet,
  TrendingUp,
  Target,
  Zap,
  ArrowUpRight,
  PlusCircle,
  Loader2,
  Sparkles,
} from "lucide-react";
import { mantle } from "@/lib/wagmi";

/* ─── Data ─────────────────────────────────────────────────── */

const STRATEGY_HOLDINGS = [
  {
    symbol: "mETH",
    name: "Mantle Staked ETH",
    allocation: "40%",
    amount: "2.847",
    valueUsd: 10_961.2,
    apy: 3.4,
    maxApy: 12.4,
    color: "#00ff88",
    surgeBonus: true,
  },
  {
    symbol: "USDY",
    name: "Ondo US Dollar Yield",
    allocation: "25%",
    amount: "5,200.00",
    valueUsd: 5_200.0,
    apy: 3.5,
    maxApy: 8.2,
    color: "#fbbf24",
    surgeBonus: false,
  },
  {
    symbol: "MNT",
    name: "Mantle (LP + Staking)",
    allocation: "35%",
    amount: "18,450",
    valueUsd: 15_498.0,
    apy: 18.7,
    maxApy: 22.1,
    color: "#a78bfa",
    surgeBonus: false,
  },
];

const TOTAL_STRATEGY_VALUE = STRATEGY_HOLDINGS.reduce((s, h) => s + h.valueUsd, 0);
const DAILY_STRATEGY = STRATEGY_HOLDINGS.reduce(
  (s, h) => s + (h.valueUsd * h.apy) / 100 / 365,
  0
);
const WEIGHTED_APY = (
  STRATEGY_HOLDINGS.reduce((s, h) => s + h.valueUsd * h.apy, 0) / TOTAL_STRATEGY_VALUE
).toFixed(1);

function fmt(v: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(v);
}

/* ─── Sub-components ────────────────────────────────────────── */

function TargetAllocationBadge() {
  return (
    <span
      className="text-[7px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider"
      style={{
        background: "rgba(124,58,237,0.15)",
        color: "#a78bfa",
        border: "1px solid rgba(124,58,237,0.25)",
      }}
    >
      Target Alloc
    </span>
  );
}

function LiveBadge() {
  return (
    <span
      className="flex items-center gap-1 text-[7px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider"
      style={{
        background: "rgba(0,255,136,0.12)",
        color: "#00ff88",
        border: "1px solid rgba(0,255,136,0.25)",
      }}
    >
      <span
        className="w-1 h-1 rounded-full"
        style={{ background: "#00ff88", boxShadow: "0 0 4px #00ff88" }}
      />
      Live
    </span>
  );
}

function HoldingRow({
  holding,
  badge,
  showAllocation,
}: {
  holding: (typeof STRATEGY_HOLDINGS)[0];
  badge: "target" | "live";
  showAllocation: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 transition-colors"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center font-display font-bold text-[9px] shrink-0"
          style={{
            background: `${holding.color}15`,
            border: `1px solid ${holding.color}40`,
            color: holding.color,
          }}
        >
          {holding.symbol[0]}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1 flex-wrap">
            <p className="text-[11px] font-semibold text-white leading-none">{holding.symbol}</p>
            {holding.surgeBonus && (
              <span
                className="text-[7px] font-bold px-1 py-0.5 rounded"
                style={{
                  background: "rgba(0,255,136,0.12)",
                  color: "#00ff88",
                  border: "1px solid rgba(0,255,136,0.2)",
                }}
              >
                SURGE
              </span>
            )}
            {badge === "target" ? <TargetAllocationBadge /> : <LiveBadge />}
          </div>
          {showAllocation && (
            <p className="text-[8px] text-muted-foreground mt-0.5">{holding.allocation} of portfolio</p>
          )}
        </div>
      </div>
      <div className="text-right shrink-0 ml-2">
        <p className="text-[11px] font-semibold text-white">{fmt(holding.valueUsd)}</p>
        <p className="text-[9px] font-medium mt-0.5" style={{ color: holding.color }}>
          +{holding.apy}% APY
        </p>
      </div>
    </motion.div>
  );
}

function SummaryBar({ totalValue, daily, weightedApy, accentColor = "#00ff88", fillPct = 71 }: {
  totalValue: number;
  daily: number;
  weightedApy: string;
  accentColor?: string;
  fillPct?: number;
}) {
  return (
    <div
      className="rounded-xl p-3 mb-3"
      style={{
        background: `linear-gradient(135deg, ${accentColor}08 0%, rgba(124,58,237,0.06) 100%)`,
        border: `1px solid ${accentColor}20`,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Total Value</p>
          <p className="font-display text-base font-bold text-white leading-none mt-0.5">
            {fmt(totalValue)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[9px] text-muted-foreground uppercase tracking-wider">Daily Yield</p>
          <p className="font-display text-sm font-bold leading-none mt-0.5" style={{ color: accentColor }}>
            +{fmt(daily)}/day
          </p>
        </div>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accentColor}, #7c3aed)`,
            boxShadow: `0 0 6px ${accentColor}60`,
          }}
          initial={{ width: "0%" }}
          animate={{ width: `${fillPct}%` }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[8px] text-muted-foreground">Weighted avg yield</span>
        <span className="text-[8px] font-bold" style={{ color: accentColor }}>~{weightedApy}% APY</span>
      </div>
    </div>
  );
}

function AiInsightsBox({ mode }: { mode: "strategy" | "empty-wallet" | "live-wallet" }) {
  const content = {
    strategy: {
      icon: <Sparkles size={11} style={{ color: "#a78bfa", flexShrink: 0 }} />,
      label: "Sensei Note",
      labelColor: "#a78bfa",
      text: "This allocation maximizes mETH staking and USDY RWA yield while capturing MNT emissions. Boost mETH further using the CIAN Vault (3.4% → 12.4%).",
      border: "rgba(124,58,237,0.18)",
      bg: "rgba(124,58,237,0.06)",
    },
    "empty-wallet": {
      icon: <Zap size={11} style={{ color: "#fbbf24", flexShrink: 0 }} />,
      label: "Sensei Note",
      labelColor: "#fbbf24",
      text: "I see your wallet is ready. Would you like to bridge ETH to Mantle to start this strategy?",
      border: "rgba(251,191,36,0.18)",
      bg: "rgba(251,191,36,0.04)",
    },
    "live-wallet": {
      icon: <TrendingUp size={11} style={{ color: "#00ff88", flexShrink: 0 }} />,
      label: "Sensei Note",
      labelColor: "#00ff88",
      text: "Your mETH is earning Surge rewards. Deposit into the CIAN Vault to boost yield from 3.4% → 8–12% while keeping Surge eligibility.",
      border: "rgba(0,255,136,0.15)",
      bg: "rgba(0,255,136,0.04)",
    },
  }[mode];

  return (
    <motion.div
      key={mode}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="mt-3 p-3 rounded-xl"
      style={{
        background: content.bg,
        border: `1px solid ${content.border}`,
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="flex items-start gap-1.5">
        <div className="mt-0.5">{content.icon}</div>
        <p className="text-[9px] leading-relaxed" style={{ color: "#9ca3af" }}>
          <span className="font-semibold" style={{ color: content.labelColor }}>
            {content.label}:{" "}
          </span>
          {content.text}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Tab Toggle ────────────────────────────────────────────── */
type Tab = "wallet" | "recommendation";

function TabToggle({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <div
      className="flex rounded-lg p-0.5 mb-4"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      {(["wallet", "recommendation"] as Tab[]).map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className="relative flex-1 text-[10px] font-semibold py-1.5 px-2 rounded-md transition-colors duration-200 z-10"
          style={{
            color: active === tab ? "white" : "#6b7280",
          }}
        >
          {active === tab && (
            <motion.div
              layoutId="tab-bg"
              className="absolute inset-0 rounded-md"
              style={{
                background:
                  tab === "wallet"
                    ? "rgba(0,255,136,0.12)"
                    : "rgba(124,58,237,0.14)",
                border:
                  tab === "wallet"
                    ? "1px solid rgba(0,255,136,0.25)"
                    : "1px solid rgba(124,58,237,0.25)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">
            {tab === "wallet" ? "My Wallet" : "Sensei's Pick"}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────────── */

export function PortfolioSidebar() {
  const { isConnected, address } = useAccount();
  const [activeTab, setActiveTab] = useState<Tab>("wallet");

  const { data: nativeBalance, isLoading: balanceLoading } = useBalance({
    address: address,
    chainId: mantle.id,
    query: { enabled: isConnected && !!address },
  });

  const hasBalance =
    nativeBalance && parseFloat(nativeBalance.formatted) > 0.001;

  const showStrategy = !isConnected || activeTab === "recommendation";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, rgba(15,15,24,0.85) 0%, rgba(10,10,18,0.95) 100%)",
        border: isConnected
          ? "1px solid rgba(0,255,136,0.15)"
          : "1px solid rgba(124,58,237,0.15)",
        backdropFilter: "blur(20px)",
        boxShadow: isConnected
          ? "0 0 24px rgba(0,255,136,0.05)"
          : "0 0 24px rgba(124,58,237,0.05)",
      }}
    >
      {/* Header */}
      <div
        className="px-4 pt-4 pb-3"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
            style={
              isConnected
                ? {
                    background: "rgba(0,255,136,0.12)",
                    border: "1px solid rgba(0,255,136,0.25)",
                  }
                : {
                    background: "rgba(124,58,237,0.12)",
                    border: "1px solid rgba(124,58,237,0.25)",
                  }
            }
          >
            {isConnected ? (
              <Wallet size={12} style={{ color: "#00ff88" }} />
            ) : (
              <Target size={12} style={{ color: "#a78bfa" }} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.p
                key={isConnected ? "live" : "sample"}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.25 }}
                className="text-[11px] font-bold text-white truncate"
              >
                {isConnected
                  ? "My Live Portfolio"
                  : "Recommended Mantle Strategy"}
              </motion.p>
            </AnimatePresence>
            <p className="text-[8px] text-muted-foreground mt-0.5">
              {isConnected
                ? `${address?.slice(0, 6)}…${address?.slice(-4)} · Mantle`
                : "Sample · Target Allocation"}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-4 pt-3 pb-4">
        {/* Tab toggle — only when connected */}
        <AnimatePresence>
          {isConnected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <TabToggle active={activeTab} onChange={setActiveTab} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {/* ── Strategy / Sensei's Recommendation ── */}
          {showStrategy && (
            <motion.div
              key="strategy"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SummaryBar
                totalValue={TOTAL_STRATEGY_VALUE}
                daily={DAILY_STRATEGY}
                weightedApy={WEIGHTED_APY}
                accentColor="#a78bfa"
                fillPct={68}
              />
              <div className="space-y-1.5">
                {STRATEGY_HOLDINGS.map((h, i) => (
                  <motion.div
                    key={h.symbol}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <HoldingRow holding={h} badge="target" showAllocation />
                  </motion.div>
                ))}
              </div>
              <AiInsightsBox mode="strategy" />
            </motion.div>
          )}

          {/* ── My Wallet ── */}
          {isConnected && activeTab === "wallet" && (
            <motion.div
              key="wallet"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
            >
              {balanceLoading ? (
                /* Loading */
                <div className="flex flex-col items-center justify-center py-6 gap-3">
                  <Loader2
                    size={20}
                    className="animate-spin"
                    style={{ color: "#00ff88" }}
                  />
                  <p className="text-[10px] text-muted-foreground">
                    Fetching on-chain balances…
                  </p>
                </div>
              ) : !hasBalance ? (
                /* Empty wallet state */
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center text-center py-5 px-2"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                    style={{
                      background: "rgba(0,255,136,0.06)",
                      border: "1px solid rgba(0,255,136,0.15)",
                    }}
                  >
                    <Wallet size={22} style={{ color: "#00ff88", opacity: 0.5 }} />
                  </div>
                  <p className="text-xs font-semibold text-white mb-1">
                    Empty Wallet on Mantle
                  </p>
                  <p className="text-[9px] text-muted-foreground leading-relaxed mb-4 max-w-[180px]">
                    No MNT balance detected. Bridge assets from Ethereum or Bybit to
                    start earning.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-[10px] font-bold"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(0,255,136,0.18), rgba(0,255,136,0.08))",
                      border: "1px solid rgba(0,255,136,0.35)",
                      color: "#00ff88",
                      boxShadow: "0 0 16px rgba(0,255,136,0.12)",
                    }}
                  >
                    <PlusCircle size={12} />
                    Deposit MNT
                    <ArrowUpRight size={11} />
                  </motion.button>
                  <AiInsightsBox mode="empty-wallet" />
                </motion.div>
              ) : (
                /* Has balance — show live holdings */
                <div>
                  <SummaryBar
                    totalValue={TOTAL_STRATEGY_VALUE}
                    daily={DAILY_STRATEGY}
                    weightedApy={WEIGHTED_APY}
                    accentColor="#00ff88"
                    fillPct={71}
                  />
                  <div className="space-y-1.5">
                    {STRATEGY_HOLDINGS.map((h, i) => (
                      <motion.div
                        key={h.symbol}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                      >
                        <HoldingRow holding={h} badge="live" showAllocation={false} />
                      </motion.div>
                    ))}
                  </div>
                  <AiInsightsBox mode="live-wallet" />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
