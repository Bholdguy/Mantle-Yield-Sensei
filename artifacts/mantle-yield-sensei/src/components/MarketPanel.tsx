import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, Wallet, PieChart, ShieldCheck } from "lucide-react";
import { useLiveMarketData } from "@/hooks/use-market";
import { Sparkline } from "./Sparkline";
import { formatCurrency, formatCompactCurrency } from "@/lib/utils";

// Generate fake sparkline history based on current price for aesthetics
const generateHistory = (currentPrice: number) => {
  let p = currentPrice * 0.95;
  return Array.from({ length: 20 }, () => {
    p = p * (1 + (Math.random() * 0.04 - 0.015));
    return p;
  });
};

export function MarketPanel() {
  const { data: marketData, isLoading } = useLiveMarketData();

  if (isLoading && !marketData) {
    return (
      <div className="h-full p-8 flex flex-col gap-6 animate-pulse">
        <div className="h-8 w-48 bg-white/10 rounded-lg"></div>
        <div className="grid gap-4">
          {[1,2,3].map(i => <div key={i} className="h-32 bg-white/5 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-transparent overflow-y-auto">
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold text-white flex items-center gap-3">
            <Activity className="text-primary" />
            Live Yield Dashboard
          </h2>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Network Synced</span>
          </div>
        </div>

        {/* Token Cards */}
        <div className="grid gap-4 mb-10">
          {marketData?.tokens.map((token) => {
            const isPositive = token.change24h >= 0;
            const color = isPositive ? "#00ff88" : "#ff4444";
            const history = generateHistory(token.price);
            
            return (
              <motion.div 
                key={token.symbol}
                layoutId={`token-${token.symbol}`}
                className="glass-card p-5 rounded-2xl group hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-display font-bold text-sm">
                      {token.symbol[0]}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-none">{token.symbol}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{token.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <motion.div 
                      key={token.price}
                      initial={{ color: "#00ff88", scale: 1.05 }}
                      animate={{ color: "#ffffff", scale: 1 }}
                      className="font-display text-xl font-bold"
                    >
                      {formatCurrency(token.price)}
                    </motion.div>
                    <div className={`flex items-center justify-end gap-1 text-xs font-medium mt-1 ${isPositive ? 'text-primary' : 'text-red-400'}`}>
                      {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      {Math.abs(token.change24h).toFixed(2)}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Live APY</p>
                    <p className="text-sm font-semibold text-primary text-glow">{token.apy.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">TVL</p>
                    <p className="text-sm font-semibold text-white">{formatCompactCurrency(token.tvl)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Vol (24h)</p>
                    <p className="text-sm font-semibold text-white">{formatCompactCurrency(token.volume24h)}</p>
                  </div>
                </div>

                <div className="h-12 w-full mt-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  <Sparkline data={history} color={color} height={48} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Protocols & Portfolio */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="text-secondary w-5 h-5" />
              <h3 className="font-semibold text-white">Active Protocols</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Mantle LSP', 'CIAN', 'Merchant Moe', 'Lendle'].map(p => (
                <div key={p} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                  {p}
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card p-5 rounded-2xl border-primary/20 bg-primary/5">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="text-primary w-5 h-5" />
              <h3 className="font-semibold text-white">Mock Portfolio</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Total Value</span>
                <span className="font-display font-bold text-white">$42,850.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Daily Earnings</span>
                <span className="font-display font-bold text-primary text-glow">+$14.23</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
