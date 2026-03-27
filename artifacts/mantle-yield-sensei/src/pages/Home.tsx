import { ChatPanel } from "@/components/ChatPanel";
import { MarketPanel } from "@/components/MarketPanel";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background overflow-hidden flex selection:bg-primary/30">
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
      <div className="relative z-10 flex w-full h-screen max-w-[1800px] mx-auto shadow-2xl">
        {/* Left Panel: AI Chat (55%) */}
        <div className="w-[55%] h-full">
          <ChatPanel />
        </div>

        {/* Right Panel: Market Dashboard (45%) */}
        <div className="w-[45%] h-full border-l border-white/5 backdrop-blur-sm bg-black/20">
          <MarketPanel />
        </div>
      </div>
    </div>
  );
}
