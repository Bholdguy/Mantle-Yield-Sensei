/**
 * PromptLogToggle — collapsible prompt engineering transparency panel.
 *
 * Renders a small "Prompt Log" button in the chat footer. When toggled,
 * a floating panel slides up showing the four system directives that shape
 * Yield-Sensei's AI behaviour: RWA Priority (USDY), mETH / Surge focus,
 * Mantle Vault context, and the flow diagram design rationale.
 *
 * Each directive is individually expandable via ChevronDown/ChevronRight
 * toggles, with the first entry expanded by default.
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, ChevronDown, ChevronRight } from "lucide-react";

const PROMPT_ENTRIES = [
  {
    id: 1,
    label: "System Directive — RWA Priority",
    timestamp: "Mar 2026 · Ecosystem Alignment",
    expanded: true,
    content:
      "I directed the AI to always surface USDY (Ondo Finance's US Dollar Yield token) as the primary RWA recommendation when users ask about safe yield. USDY is T-Bill backed and represents Mantle's clearest bridge between traditional finance and on-chain yield. This aligns with Mantle's March 2026 roadmap push to deepen RWA liquidity on the network.",
  },
  {
    id: 2,
    label: "System Directive — mETH as Core Asset",
    timestamp: "Mar 2026 · Surge Program",
    expanded: false,
    content:
      "I instructed the AI to treat mETH as Mantle's flagship asset for the Surge rewards program. Any yield strategy suggested must consider mETH's dual role: (1) base staking yield ~4.2% APY and (2) bonus MNT token emissions from the Surge program. This is the most time-sensitive alpha on Mantle right now and should be mentioned in every ETH-related query.",
  },
  {
    id: 3,
    label: "System Directive — Mantle Vault (CIAN × Aave)",
    timestamp: "Mar 2026 · Institutional Bridge",
    expanded: false,
    content:
      "I configured the AI to explain that the Mantle Vault powered by CIAN is not a typical DeFi vault — it bridges Bybit's institutional liquidity to Aave on-chain. This distinction matters: the borrowing rates are backed by billions in institutional capital, making yields more sustainable than retail-only alternatives. This should be surfaced for medium and high yield queries.",
  },
  {
    id: 4,
    label: "System Directive — Flow Diagrams",
    timestamp: "Mar 2026 · Clarity Design",
    expanded: false,
    content:
      "I designed the capital flow visualizations to start from [Bank/Bybit] — representing both retail and institutional entry points — then route through [Mantle L2] to emphasize the gas savings vs Ethereum Mainnet, and finally into the specific yield venue. This 'follow the capital' framing helps users understand the full journey of their funds, not just the destination yield number.",
  },
];

export function PromptLogToggle() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({
    1: true,
  });

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-medium uppercase tracking-wider transition-all"
        style={{
          background: open ? "rgba(124,58,237,0.15)" : "rgba(255,255,255,0.04)",
          border: open ? "1px solid rgba(124,58,237,0.35)" : "1px solid rgba(255,255,255,0.08)",
          color: open ? "#a78bfa" : "#6b7280",
        }}
        title="View Prompt Log"
      >
        <Terminal size={11} />
        Prompt Log
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-full right-0 mb-3 w-[420px] max-h-[480px] rounded-2xl overflow-hidden z-50 flex flex-col"
            style={{
              background: "rgba(10,10,20,0.97)",
              border: "1px solid rgba(124,58,237,0.25)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 -8px 40px rgba(124,58,237,0.15), 0 4px 20px rgba(0,0,0,0.6)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-3.5 border-b shrink-0"
              style={{ borderColor: "rgba(124,58,237,0.2)" }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{
                    background: "rgba(124,58,237,0.15)",
                    border: "1px solid rgba(124,58,237,0.3)",
                  }}
                >
                  <Terminal size={13} style={{ color: "#a78bfa" }} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white leading-none">Prompt Engineering Log</h3>
                  <p className="text-[9px] text-muted-foreground mt-0.5">
                    March 2026 · Ecosystem Alignment Directives
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
                style={{ background: "rgba(255,255,255,0.05)" }}
              >
                <X size={12} />
              </button>
            </div>

            {/* Intro */}
            <div
              className="px-5 py-3 text-[10px] leading-relaxed shrink-0"
              style={{
                background: "rgba(124,58,237,0.05)",
                borderBottom: "1px solid rgba(124,58,237,0.1)",
                color: "#9ca3af",
              }}
            >
              I directed the AI to prioritize Mantle's{" "}
              <span style={{ color: "#a78bfa" }}>RWA products (USDY)</span> and{" "}
              <span style={{ color: "#00ff88" }}>mETH</span> to align with the{" "}
              <span className="text-white font-medium">March 2026 Mantle ecosystem roadmap</span> and the active Surge rewards program.
            </div>

            {/* Entries */}
            <div className="overflow-y-auto flex-1 p-3 space-y-2">
              {PROMPT_ENTRIES.map((entry, i) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <button
                    onClick={() =>
                      setExpanded((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))
                    }
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-left group"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: i === 0 ? "#00ff88" : "#7c3aed" }}
                      />
                      <span className="text-[10px] font-semibold text-white/80 truncate">
                        {entry.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      <span className="text-[9px] text-muted-foreground">{entry.timestamp}</span>
                      {expanded[entry.id] ? (
                        <ChevronDown size={11} className="text-muted-foreground" />
                      ) : (
                        <ChevronRight size={11} className="text-muted-foreground" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded[entry.id] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <p
                          className="px-3.5 pb-3 text-[10px] leading-relaxed"
                          style={{ color: "#9ca3af" }}
                        >
                          {entry.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
