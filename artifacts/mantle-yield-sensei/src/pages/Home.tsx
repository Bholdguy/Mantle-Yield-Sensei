/**
 * Home — the single-page layout for Yield-Sensei.
 *
 * Renders a full-viewport two-panel grid:
 *   Left  55% — ChatPanel (AI conversation + strategy cards)
 *   Right 45% — MarketPanel (live yield dashboard + portfolio sidebar)
 *
 * A layered background (mesh image + dark overlay + gradient) provides the
 * glassmorphism depth without affecting panel z-index. The 28px footer is
 * reserved for the builder attribution line.
 */
import { ChatPanel } from "@/components/ChatPanel";
import { MarketPanel } from "@/components/MarketPanel";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background overflow-hidden flex flex-col selection:bg-primary/30">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/dark-mesh-bg.png`}
          alt="Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-background/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-primary/10" />
      </div>

      {/* Main Layout Grid */}
      <div className="relative z-10 flex flex-1 w-full max-w-[1800px] mx-auto shadow-2xl" style={{ height: "calc(100vh - 28px)" }}>
        {/* Left Panel: AI Chat (55%) */}
        <div className="w-[55%] h-full">
          <ChatPanel />
        </div>

        {/* Right Panel: Market Dashboard (45%) */}
        <div className="w-[45%] h-full border-l border-white/5 backdrop-blur-sm bg-black/20">
          <MarketPanel />
        </div>
      </div>

      {/* Footer */}
      <div
        className="relative z-10 flex items-center justify-center h-7 shrink-0"
        style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
      >
        <p
          className="text-[9px] font-medium tracking-widest uppercase select-none"
          style={{ color: "rgba(255,255,255,0.18)" }}
        >
          Built by a Human, Accelerated by AI
        </p>
      </div>
    </div>
  );
}
