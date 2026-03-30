import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, Wallet, ShieldCheck } from "lucide-react";
import { useAccount } from "wagmi";
import { useLiveMarketData } from "@/hooks/use-market";
import { Sparkline } from "./Sparkline";
import { VaultStatus } from "./VaultStatus";
import { ConnectedPortfolio } from "./ConnectedPortfolio";
import { formatCurrency, formatCompactCurrency } from "@/lib/utils";

const generateHistory = (currentPrice: number, seed: number) => {
  let p = currentPrice * 0.93;
  return Array.from({ length: 24 }, (_, i) => {
    p = p * (1 + (Math.sin(i * seed + i) * 0.018 + (Math.random() * 0.025 - 0.01)));
    return p;
  });
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

const headerVariants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const TOKEN_SEEDS = { MNT: 1.3, mETH: 2.1, USDY: 0.7 };

export function MarketPanel() {
  const { data: marketData, isLoading } = useLiveMarketData();
  const { isConnected } = useAccount();

  if (isLoading && !marketData) {
    return (
      <div className="h-full p-8 flex flex-col gap-6 animate-pulse">
        <div className="h-8 w-48 bg-white/10 rounded-lg" />
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-white/5 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-transparent overflow-y-auto">
      <div className="p-8">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="show"
          className="flex items-center justify-between mb-8"
        >
          <h2 className="font-display text-2xl font-bold text-white flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            >
              <Activity className="text-primary" />
            </motion.div>
            Live Yield Dashboard
          </h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Network Synced
            </span>
          </motion.div>
        </motion.div>

        {/* Token Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-4 mb-6"
        >
          {marketData?.tokens.map((token) => {
            const isPositive = token.change24h >= 0;
            const color = isPositive ? "#00ff88" : "#ff4444";
            const seed = TOKEN_SEEDS[token.symbol as keyof typeof TOKEN_SEEDS] ?? 1.0;
            const history = generateHistory(token.price, seed);

            return (
              <motion.div
                key={token.symbol}
                variants={cardVariants}
                className="glass-card p-5 rounded-2xl group hover:border-primary/30 transition-colors cursor-default"
                whileHover={{ scale: 1.012, transition: { duration: 0.2 } }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-display font-bold text-sm"
                      whileHover={{
                        boxShadow: `0 0 0 2px ${color}55`,
                        borderColor: `${color}66`,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {token.symbol[0]}
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-none">
                        {token.symbol}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">{token.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <motion.div
                      key={token.price}
                      initial={{ color: "#00ff88", scale: 1.06 }}
                      animate={{ color: "#ffffff", scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="font-display text-xl font-bold"
                    >
                      {formatCurrency(token.price)}
                    </motion.div>
                    <div
                      className={`flex items-center justify-end gap-1 text-xs font-medium mt-1 ${
                        isPositive ? "text-primary" : "text-red-400"
                      }`}
                    >
                      {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      {Math.abs(token.change24h).toFixed(2)}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Live APY</p>
                    <p className="text-sm font-semibold text-primary">{token.apy.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">TVL</p>
                    <p className="text-sm font-semibold text-white">
                      {formatCompactCurrency(token.tvl)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Vol (24h)</p>
                    <p className="text-sm font-semibold text-white">
                      {formatCompactCurrency(token.volume24h)}
                    </p>
                  </div>
                </div>

                {/* Animated sparkline */}
                <div className="h-12 w-full mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  <Sparkline data={history} color={color} height={48} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Protocols & Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="text-secondary w-5 h-5" />
              <h3 className="font-semibold text-white">Active Protocols</h3>
            </div>
            <motion.div
              className="flex flex-wrap gap-2"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {["Mantle LSP", "CIAN", "Merchant Moe", "Lendle"].map((p) => (
                <motion.div
                  key={p}
                  variants={cardVariants}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300"
                >
                  {p}
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="glass-card p-5 rounded-2xl border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="text-primary w-5 h-5" />
              <h3 className="font-semibold text-white">
                {isConnected ? "Live Portfolio" : "Mock Portfolio"}
              </h3>
            </div>
            {!isConnected ? (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Total Value</span>
                  <motion.span
                    className="font-display font-bold text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    $42,850.00
                  </motion.span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Daily Earnings</span>
                  <motion.span
                    className="font-display font-bold text-primary"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.05, type: "spring", stiffness: 200 }}
                    style={{ textShadow: "0 0 10px rgba(0,255,136,0.5)" }}
                  >
                    +$14.23
                  </motion.span>
                </div>
                <p className="text-[9px] text-muted-foreground mt-2 pt-2 border-t border-white/5">
                  Connect wallet to see your live Mantle portfolio
                </p>
              </div>
            ) : (
              <p className="text-xs text-primary">↓ See connected portfolio below</p>
            )}
          </div>
        </motion.div>

        {/* Connected Portfolio — shown when wallet is connected */}
        {isConnected && <ConnectedPortfolio />}

        {/* Mantle Vault Status */}
        <VaultStatus />
      </div>
    </div>
  );
}
