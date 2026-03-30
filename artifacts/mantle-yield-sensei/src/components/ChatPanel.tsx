import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { useChat } from "@/hooks/use-ai";
import { StrategyCard } from "./StrategyCard";
import { DistributionToastManager } from "./DistributionToast";
import { FlowDiagram } from "./FlowDiagram";
import { PromptLogToggle } from "./PromptLog";
import { WalletButton } from "./WalletButton";
import {
  ChatMessage,
  MantleStrategy,
  FlowDiagram as FlowDiagramType,
} from "@workspace/api-client-react/src/generated/api.schemas";
import { cn } from "@/lib/utils";

type ExtendedMessage = ChatMessage & {
  strategy?: MantleStrategy;
  flowDiagram?: FlowDiagramType;
};

const SUGGESTIONS = [
  "I want 10% yield on my ETH",
  "Why Mantle?",
  "What's the safest RWA yield?",
  "Maximize my MNT returns",
];

const MOCK_AI_RESPONSE = {
  message:
    "Based on your goal, I've constructed a highly optimized strategy leveraging the Mantle ecosystem's top protocols. This minimizes smart contract risk while maximizing native token emissions.",
  strategy: {
    title: "mETH Supercharged Vault",
    steps: [
      "Bridge ETH to Mantle Network via official bridge",
      "Stake ETH for mETH on Mantle LSP",
      "Deposit mETH into CIAN delta-neutral automated vault",
      "Claim daily MNT rewards and auto-compound",
    ],
    estimatedApy: 12.4,
    riskLevel: "medium" as const,
    protocols: ["Mantle LSP", "CIAN", "Merchant Moe"],
  },
  timestamp: new Date().toISOString(),
};

function renderContent(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function ChatPanel() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ExtendedMessage[]>([
    {
      role: "assistant",
      content:
        "Welcome to Mantle Yield-Sensei. I'm your AI wealth manager specialized in the Mantle DeFi ecosystem. What is your financial goal today?",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [activeFacts, setActiveFacts] = useState<string[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const chatMutation = useChat();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatMutation.isPending]);

  const handleSend = (text: string) => {
    if (!text.trim() || chatMutation.isPending) return;

    const userMsg: ExtendedMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    chatMutation.mutate(
      {
        data: {
          message: text,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content,
            timestamp: m.timestamp,
          })),
        },
      },
      {
        onSuccess: (res) => {
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content: res.message,
              timestamp: res.timestamp,
              strategy: res.strategy,
              flowDiagram: res.flowDiagram,
            },
          ]);
          if (res.distributionLayerFacts?.length) {
            setActiveFacts(res.distributionLayerFacts);
          }
        },
        onError: () => {
          setTimeout(() => {
            setMessages((prev) => [
              ...prev,
              {
                role: "assistant",
                content: MOCK_AI_RESPONSE.message,
                strategy: MOCK_AI_RESPONSE.strategy,
                timestamp: new Date().toISOString(),
              },
            ]);
          }, 1000);
        },
      }
    );
  };

  return (
    <>
      {activeFacts.length > 0 && (
        <DistributionToastManager
          facts={activeFacts}
          onDone={() => setActiveFacts([])}
        />
      )}
      <div className="flex flex-col h-full glass-panel border-r border-white/5 relative z-10">
        {/* Header */}
        <div className="h-20 border-b border-white/10 flex items-center justify-between px-8 shrink-0 bg-white/[0.01]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full" />
              <img
                src={`${import.meta.env.BASE_URL}images/mantle-logo.png`}
                alt="Mantle Logo"
                className="w-10 h-10 relative z-10 drop-shadow-[0_0_10px_rgba(0,255,136,0.8)]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling?.classList.remove("hidden");
                }}
              />
              <div className="hidden w-10 h-10 bg-primary/20 rounded-full border border-primary/50 flex items-center justify-center relative z-10 text-primary">
                <Bot size={20} />
              </div>
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white tracking-wide">
                Mantle Yield-Sensei
              </h1>
              <p className="text-xs text-primary font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00ff88]" />
                AI Manager Active
              </p>
            </div>
          </div>
          {/* Right header controls */}
          <div className="flex items-center gap-3">
            <WalletButton />
            {/* Prompt Log toggle — positioned relative so the panel anchors correctly */}
            <div className="relative">
              <PromptLogToggle />
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4",
                  msg.role === "user" ? "ml-auto flex-row-reverse max-w-[80%]" : "max-w-[90%]"
                )}
              >
                <div
                  className={cn(
                    "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 border",
                    msg.role === "user"
                      ? "bg-secondary/20 border-secondary/50 text-secondary"
                      : "bg-primary/20 border-primary/50 text-primary shadow-[0_0_10px_rgba(0,255,136,0.2)]"
                  )}
                >
                  {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div className="flex flex-col gap-2 min-w-0 flex-1">
                  <div
                    className={cn(
                      "p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line",
                      msg.role === "user"
                        ? "bg-secondary/10 border border-secondary/20 text-white rounded-tr-none"
                        : "glass-card border-white/5 text-gray-200 rounded-tl-none"
                    )}
                  >
                    {msg.role === "assistant"
                      ? renderContent(msg.content)
                      : msg.content}
                  </div>

                  {msg.flowDiagram && (
                    <FlowDiagram diagram={msg.flowDiagram} />
                  )}

                  {msg.strategy && <StrategyCard strategy={msg.strategy} />}
                </div>
              </motion.div>
            ))}
            {chatMutation.isPending && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 max-w-[85%]"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/50 text-primary flex items-center justify-center mt-1">
                  <Bot size={16} />
                </div>
                <div className="glass-card p-4 rounded-2xl rounded-tl-none flex items-center gap-3 text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  Sensei is analyzing Mantle ecosystem...
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-background/50 backdrop-blur-md border-t border-white/5">
          {messages.length === 1 && (
            <div className="flex gap-3 mb-4 overflow-x-auto pb-2 scrollbar-hide">
              {SUGGESTIONS.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(sug)}
                  className="whitespace-nowrap px-4 py-2 rounded-full border border-primary/20 bg-primary/5 hover:bg-primary/15 text-primary text-xs font-medium transition-all"
                >
                  {sug}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="relative flex items-center"
          >
            <div className="absolute left-4 text-muted-foreground">
              <Sparkles
                size={20}
                className={input ? "text-primary transition-colors" : ""}
              />
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your financial goal..."
              className="w-full bg-white/5 border-2 border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 rounded-2xl py-4 pl-12 pr-16 text-white placeholder:text-muted-foreground transition-all outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || chatMutation.isPending}
              className="absolute right-2 p-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_15px_rgba(0,255,136,0.4)] disabled:opacity-50 disabled:shadow-none transition-all"
            >
              <Send
                size={20}
                className={
                  input.trim()
                    ? "translate-x-0.5 -translate-y-0.5 transition-transform"
                    : ""
                }
              />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
