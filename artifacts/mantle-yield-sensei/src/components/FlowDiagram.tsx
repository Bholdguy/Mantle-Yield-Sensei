/**
 * FlowDiagram — animated capital flow visualisation.
 *
 * Renders the `flowDiagram` field from an AI response as a left-to-right
 * node chain connected by animated flowing particles. Each node is styled
 * by name (e.g. "mETH" → emerald, "Mantle Vault" → purple) and falls back
 * to a default emerald style for unknown nodes. A result badge showing the
 * expected APY is appended after the final node.
 */
import { motion } from "framer-motion";
import { Landmark, Layers, Coins, Vault, TrendingUp, Database } from "lucide-react";
import { FlowDiagram as FlowDiagramType } from "@workspace/api-client-react/src/generated/api.schemas";

type NodeStyle = {
  bg: string;
  border: string;
  text: string;
  glow: string;
  icon: React.ElementType;
};

const NODE_STYLES: Record<string, NodeStyle> = {
  "Bank/Bybit": {
    bg: "rgba(59,130,246,0.10)",
    border: "rgba(59,130,246,0.45)",
    text: "#93c5fd",
    glow: "rgba(59,130,246,0.25)",
    icon: Landmark,
  },
  "Mantle L2": {
    bg: "rgba(255,255,255,0.06)",
    border: "rgba(255,255,255,0.22)",
    text: "#e5e7eb",
    glow: "rgba(255,255,255,0.10)",
    icon: Layers,
  },
  ETH: {
    bg: "rgba(255,255,255,0.07)",
    border: "rgba(255,255,255,0.25)",
    text: "#ffffff",
    glow: "rgba(255,255,255,0.15)",
    icon: Coins,
  },
  mETH: {
    bg: "rgba(0,255,136,0.10)",
    border: "rgba(0,255,136,0.45)",
    text: "#00ff88",
    glow: "rgba(0,255,136,0.25)",
    icon: Coins,
  },
  "mETH + Surge": {
    bg: "rgba(0,255,136,0.12)",
    border: "rgba(0,255,136,0.50)",
    text: "#00ff88",
    glow: "rgba(0,255,136,0.30)",
    icon: TrendingUp,
  },
  "mETH + USDY": {
    bg: "rgba(0,255,136,0.10)",
    border: "rgba(0,255,136,0.40)",
    text: "#00ff88",
    glow: "rgba(0,255,136,0.22)",
    icon: Database,
  },
  "Mantle Vault": {
    bg: "rgba(124,58,237,0.12)",
    border: "rgba(124,58,237,0.5)",
    text: "#a78bfa",
    glow: "rgba(124,58,237,0.3)",
    icon: Vault,
  },
  "CIAN Vault": {
    bg: "rgba(124,58,237,0.12)",
    border: "rgba(124,58,237,0.5)",
    text: "#a78bfa",
    glow: "rgba(124,58,237,0.3)",
    icon: Vault,
  },
  "USDY Vault": {
    bg: "rgba(251,191,36,0.10)",
    border: "rgba(251,191,36,0.40)",
    text: "#fbbf24",
    glow: "rgba(251,191,36,0.20)",
    icon: Vault,
  },
};

const DEFAULT_STYLE: NodeStyle = {
  bg: "rgba(0,255,136,0.08)",
  border: "rgba(0,255,136,0.3)",
  text: "#00ff88",
  glow: "rgba(0,255,136,0.2)",
  icon: Coins,
};

/**
 * Renders an animated connector line with three staggered particles that
 * travel left-to-right, communicating active capital movement between nodes.
 */
function FlowingParticles({ color }: { color: string }) {
  return (
    <div className="relative w-10 h-4 flex items-center overflow-visible">
      {/* Base connector line */}
      <div
        className="absolute inset-y-0 left-0 right-0 m-auto h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}55, transparent)` }}
      />
      {/* Animated particles */}
      {[0, 0.5, 1.0].map((delay) => (
        <motion.div
          key={delay}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: color,
            boxShadow: `0 0 4px ${color}`,
            top: "50%",
            translateY: "-50%",
          }}
          animate={{ left: ["-4px", "calc(100% + 4px)"], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.4,
            delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

interface FlowDiagramProps {
  diagram: FlowDiagramType;
}

export function FlowDiagram({ diagram }: FlowDiagramProps) {
  const { nodes, labels, result } = diagram;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="mt-3 p-4 rounded-2xl"
      style={{
        background: "rgba(0,0,0,0.35)",
        border: "1px solid rgba(0,255,136,0.12)",
        backdropFilter: "blur(14px)",
      }}
    >
      <p className="text-[9px] font-semibold uppercase tracking-widest mb-4"
        style={{ color: "#4b5563" }}>
        Capital Flow
      </p>

      <div className="flex items-start gap-1 flex-wrap">
        {nodes.map((node, i) => {
          const style = NODE_STYLES[node] ?? DEFAULT_STYLE;
          const Icon = style.icon;
          const label = labels?.[i];
          const isLast = i === nodes.length - 1;

          return (
            <div key={`${node}-${i}`} className="flex items-start gap-1">
              {/* Node */}
              <motion.div
                initial={{ opacity: 0, scale: 0.78, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  delay: 0.2 + i * 0.15,
                  duration: 0.4,
                  type: "spring",
                  stiffness: 220,
                  damping: 20,
                }}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl whitespace-nowrap relative"
                  style={{
                    background: style.bg,
                    border: `1px solid ${style.border}`,
                    boxShadow: `0 0 12px ${style.glow}, inset 0 0 8px ${style.glow}`,
                  }}
                >
                  <Icon
                    size={11}
                    style={{ color: style.text, flexShrink: 0 }}
                  />
                  <span
                    className="font-display font-bold text-[11px]"
                    style={{ color: style.text }}
                  >
                    {node}
                  </span>
                </div>
                {label && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="text-[8.5px] text-center leading-tight max-w-[88px]"
                    style={{ color: "#6b7280" }}
                  >
                    {label}
                  </motion.span>
                )}
              </motion.div>

              {/* Connector with flowing particles */}
              {!isLast && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.32 + i * 0.15 }}
                  className="mt-2"
                >
                  <FlowingParticles color={style.text} />
                </motion.div>
              )}
            </div>
          );
        })}

        {/* Result badge */}
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -6 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              delay: 0.2 + nodes.length * 0.15 + 0.1,
              type: "spring",
              stiffness: 250,
              damping: 20,
            }}
            className="flex items-center gap-1 mt-1.5 ml-0.5"
          >
            <span className="text-[10px] font-bold text-muted-foreground">=</span>
            <div
              className="px-2.5 py-1 rounded-lg font-display font-bold text-[11px]"
              style={{
                background: "rgba(0,255,136,0.12)",
                border: "1px solid rgba(0,255,136,0.35)",
                color: "#00ff88",
                boxShadow: "0 0 10px rgba(0,255,136,0.2)",
              }}
            >
              {result}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
