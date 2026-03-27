import { motion } from "framer-motion";
import { Copy, ShieldAlert, ArrowRight, Zap } from "lucide-react";
import { MantleStrategy } from "@workspace/api-client-react/src/generated/api.schemas";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface StrategyCardProps {
  strategy: MantleStrategy;
}

export function StrategyCard({ strategy }: StrategyCardProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(`Strategy: ${strategy.title}\nAPY: ${strategy.estimatedApy}%\nRisk: ${strategy.riskLevel}`);
    toast({
      title: "Strategy Copied",
      description: "Ready to paste into your notes.",
    });
  };

  const riskColors = {
    low: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    medium: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    high: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-4 glass-card rounded-2xl overflow-hidden border border-primary/20 box-glow"
    >
      <div className="bg-primary/5 p-5 border-b border-primary/10">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-primary" />
              <h4 className="font-display text-lg font-bold text-white">{strategy.title}</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {strategy.protocols.map(p => (
                <span key={p} className="px-2 py-0.5 text-xs font-medium rounded-md bg-white/5 border border-white/10 text-muted-foreground">
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-display font-bold text-primary text-glow">
              {strategy.estimatedApy}% APY
            </div>
            <div className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border mt-1", riskColors[strategy.riskLevel])}>
              <ShieldAlert className="w-3 h-3" />
              {strategy.riskLevel.toUpperCase()} RISK
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <h5 className="text-sm font-semibold text-white/80 mb-3 uppercase tracking-wider">Execution Steps</h5>
        <div className="space-y-3">
          {strategy.steps.map((step, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-display font-bold text-xs mt-0.5">
                {idx + 1}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-black/20 p-4 border-t border-white/5 flex justify-end">
        <button 
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors border border-white/10"
        >
          <Copy className="w-4 h-4" />
          Copy Strategy
        </button>
      </div>
    </motion.div>
  );
}
