/**
 * VaultStatus — Mantle Vault health monitor card.
 *
 * Displays three static security metrics (Security Score, Uptime, Audit
 * Status) for the CIAN × Aave Mantle Vault, alongside an animated network
 * health progress bar. LiveBadge and SecureBadge are pulsing sub-components
 * that communicate operational status using the emerald / purple colour
 * language established across the dashboard.
 */
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Zap } from "lucide-react";

const VAULT_STATS = [
  { label: "Security Score", value: "99.8%", icon: ShieldCheck },
  { label: "Uptime", value: "100%", icon: Zap },
  { label: "Audit Status", value: "Verified", icon: Lock },
];

export function VaultStatus() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card rounded-2xl p-5 mt-4"
      style={{ borderColor: "rgba(0,255,136,0.2)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "rgba(0,255,136,0.12)",
              border: "1px solid rgba(0,255,136,0.25)",
            }}
          >
            <ShieldCheck size={16} style={{ color: "#00ff88" }} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white leading-none">Mantle Vault</h3>
            <p className="text-[10px] text-muted-foreground mt-0.5 uppercase tracking-wider">
              Distribution Layer
            </p>
          </div>
        </div>

        {/* Live + Secure badges */}
        <div className="flex items-center gap-2">
          <LiveBadge />
          <SecureBadge />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {VAULT_STATS.map(({ label, value, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 + i * 0.12, duration: 0.5, ease: "easeOut" }}
            className="rounded-xl p-3 text-center"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <Icon size={13} className="mx-auto mb-1.5" style={{ color: "#00ff88" }} />
            <p className="text-xs font-bold text-white leading-none">{value}</p>
            <p className="text-[10px] text-muted-foreground mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
            Network Health
          </span>
          <span className="text-[10px] font-bold" style={{ color: "#00ff88" }}>
            Optimal
          </span>
        </div>
        <div
          className="h-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #00ff88, rgba(124,58,237,0.8))",
              boxShadow: "0 0 8px rgba(0,255,136,0.5)",
            }}
            initial={{ width: "0%" }}
            animate={{ width: "97%" }}
            transition={{ duration: 1.4, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function LiveBadge() {
  return (
    <div className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.2)" }}>
      {/* Pulse rings */}
      <div className="relative w-2 h-2 flex-shrink-0">
        {/* Outer ring 1 */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: "rgba(0,255,136,0.3)" }}
          animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
        {/* Outer ring 2 (delayed) */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: "rgba(0,255,136,0.2)" }}
          animate={{ scale: [1, 2.8, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
        />
        {/* Core dot */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "#00ff88",
            boxShadow: "0 0 6px #00ff88, 0 0 12px rgba(0,255,136,0.4)",
          }}
        />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#00ff88" }}>
        Live
      </span>
    </div>
  );
}

function SecureBadge() {
  return (
    <div className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.25)" }}>
      {/* Slow pulse ring on the lock icon */}
      <div className="relative w-2 h-2 flex-shrink-0">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: "rgba(124,58,237,0.4)" }}
          animate={{ scale: [1, 2.0, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1 }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "#7c3aed",
            boxShadow: "0 0 6px #7c3aed, 0 0 12px rgba(124,58,237,0.4)",
          }}
        />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#a78bfa" }}>
        Secure
      </span>
    </div>
  );
}
