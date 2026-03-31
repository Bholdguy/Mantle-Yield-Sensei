/**
 * DistributionToastManager / DistributionToast
 *
 * Displays a staggered sequence of "Mantle Distribution Layer" fact toasts
 * when the AI returns `distributionLayerFacts` (triggered by "Why Mantle?"
 * type queries). Each fact enters from the right, auto-dismisses after 5.5s,
 * and includes a depleting progress bar. The manager schedules them 900ms
 * apart and calls `onDone` after the last toast has been dismissed.
 */
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap } from "lucide-react";

interface ToastItem {
  id: number;
  text: string;
}

interface DistributionToastManagerProps {
  facts: string[];
  onDone?: () => void;
}

let toastIdCounter = 0;

export function DistributionToastManager({ facts, onDone }: DistributionToastManagerProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const scheduledRef = useRef(false);

  useEffect(() => {
    if (!facts.length || scheduledRef.current) return;
    scheduledRef.current = true;

    facts.forEach((text, i) => {
      const delay = i * 900;
      setTimeout(() => {
        const id = ++toastIdCounter;
        setToasts((prev) => [...prev, { id, text }]);

        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
          if (i === facts.length - 1) onDone?.();
        }, 5500);
      }, delay);
    });
  }, [facts, onDone]);

  return (
    <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 80, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.88 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="pointer-events-auto"
          >
            <DistributionToast
              text={toast.text}
              onClose={() =>
                setToasts((prev) => prev.filter((t) => t.id !== toast.id))
              }
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function DistributionToast({
  text,
  onClose,
}: {
  text: string;
  onClose: () => void;
}) {
  return (
    <div
      className="relative flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-2xl"
      style={{
        background: "rgba(10, 10, 20, 0.88)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderColor: "rgba(0, 255, 136, 0.25)",
        boxShadow:
          "0 0 0 1px rgba(0,255,136,0.08), 0 8px 40px rgba(0,0,0,0.6), 0 0 24px rgba(0,255,136,0.06)",
        maxWidth: "360px",
        minWidth: "300px",
      }}
    >
      {/* Glow bar on left edge */}
      <div
        className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full"
        style={{
          background:
            "linear-gradient(to bottom, #00ff88, rgba(124,58,237,0.8))",
          boxShadow: "0 0 8px rgba(0,255,136,0.6)",
        }}
      />

      {/* Icon */}
      <div
        className="mt-0.5 flex-shrink-0 rounded-lg p-1.5"
        style={{
          background: "rgba(0,255,136,0.12)",
          border: "1px solid rgba(0,255,136,0.2)",
        }}
      >
        <Zap size={14} style={{ color: "#00ff88" }} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p
          className="text-[11px] font-semibold uppercase tracking-widest mb-1"
          style={{ color: "#00ff88" }}
        >
          Mantle Distribution Layer
        </p>
        <p className="text-xs leading-relaxed" style={{ color: "#c8d6e5" }}>
          {text}
        </p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="flex-shrink-0 mt-0.5 rounded-md p-1 transition-colors"
        style={{ color: "rgba(255,255,255,0.3)" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.color = "rgba(255,255,255,0.7)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = "rgba(255,255,255,0.3)")
        }
      >
        <X size={12} />
      </button>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 rounded-b-2xl"
        style={{
          background:
            "linear-gradient(to right, #00ff88, rgba(124,58,237,0.6))",
        }}
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: 5.5, ease: "linear" }}
      />
    </div>
  );
}
