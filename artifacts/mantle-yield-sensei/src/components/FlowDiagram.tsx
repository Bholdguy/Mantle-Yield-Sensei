import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FlowDiagram as FlowDiagramType } from "@workspace/api-client-react/src/generated/api.schemas";

const NODE_COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  ETH: {
    bg: "rgba(255,255,255,0.07)",
    border: "rgba(255,255,255,0.25)",
    text: "#ffffff",
    glow: "rgba(255,255,255,0.15)",
  },
  mETH: {
    bg: "rgba(0,255,136,0.10)",
    border: "rgba(0,255,136,0.45)",
    text: "#00ff88",
    glow: "rgba(0,255,136,0.25)",
  },
  "Mantle Vault": {
    bg: "rgba(124,58,237,0.12)",
    border: "rgba(124,58,237,0.5)",
    text: "#a78bfa",
    glow: "rgba(124,58,237,0.3)",
  },
};

const DEFAULT_COLOR = {
  bg: "rgba(0,255,136,0.08)",
  border: "rgba(0,255,136,0.3)",
  text: "#00ff88",
  glow: "rgba(0,255,136,0.2)",
};

interface FlowDiagramProps {
  diagram: FlowDiagramType;
}

export function FlowDiagram({ diagram }: FlowDiagramProps) {
  const { nodes, labels } = diagram;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="mt-4 p-4 rounded-2xl"
      style={{
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(0,255,136,0.12)",
        backdropFilter: "blur(12px)",
      }}
    >
      <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        Capital Flow
      </p>
      <div className="flex items-center gap-2 flex-wrap">
        {nodes.map((node, i) => {
          const colors = NODE_COLORS[node] ?? DEFAULT_COLOR;
          const label = labels?.[i];
          return (
            <div key={node} className="flex items-center gap-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{
                  delay: 0.3 + i * 0.18,
                  duration: 0.45,
                  type: "spring",
                  stiffness: 200,
                  damping: 18,
                }}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className="relative px-4 py-2.5 rounded-xl font-display font-bold text-sm whitespace-nowrap"
                  style={{
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                    boxShadow: `0 0 16px ${colors.glow}, inset 0 0 12px ${colors.glow}`,
                  }}
                >
                  {node}
                </div>
                {label && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.18 }}
                    className="text-[9px] text-muted-foreground text-center leading-tight max-w-[80px]"
                  >
                    {label}
                  </motion.span>
                )}
              </motion.div>

              {i < nodes.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.42 + i * 0.18, duration: 0.35, ease: "easeOut" }}
                  style={{ transformOrigin: "left center" }}
                  className="self-start mt-2.5"
                >
                  <ArrowRight
                    size={16}
                    style={{ color: "#00ff88", filter: "drop-shadow(0 0 4px rgba(0,255,136,0.6))" }}
                  />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
