import { Router, type IRouter } from "express";
import { SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";

const router: IRouter = Router();

interface Strategy {
  title: string;
  steps: string[];
  estimatedApy: number;
  riskLevel: "low" | "medium" | "high";
  protocols: string[];
}

interface FlowDiagram {
  nodes: string[];
  labels?: string[];
  result?: string;
}

const DISTRIBUTION_LAYER_FACTS = [
  "⚡ 80% lower gas fees than Ethereum mainnet — execute complex DeFi strategies without fee drag eating your yield.",
  "🏦 Mantle's Distribution Layer bridges TradFi liquidity directly to on-chain yield — institutional capital meets DeFi.",
  "🔗 EVM-equivalent architecture means every Ethereum protocol can deploy on Mantle with zero code changes.",
  "💎 $MNT stakers govern the Distribution Layer — aligning incentives between liquidity providers and the network.",
  "🌐 Mantle processes 1,000+ TPS with Ethereum-grade security via EigenDA data availability layer.",
];

function generateMantleStrategy(message: string): {
  response: string;
  strategy?: Strategy;
  distributionLayerFacts?: string[];
  flowDiagram?: FlowDiagram;
} {
  const lowerMsg = message.toLowerCase();

  const isWhyMantle =
    lowerMsg.includes("why mantle") ||
    lowerMsg.includes("why use mantle") ||
    lowerMsg.includes("what is mantle") ||
    lowerMsg.includes("tell me about mantle") ||
    lowerMsg.includes("distribution layer") ||
    lowerMsg.includes("what makes mantle") ||
    lowerMsg.includes("mantle vs") ||
    lowerMsg.includes("vs ethereum") ||
    lowerMsg.includes("why not ethereum") ||
    lowerMsg.includes("gas fees") ||
    (lowerMsg.includes("mantle") && (lowerMsg.includes("different") || lowerMsg.includes("special") || lowerMsg.includes("unique") || lowerMsg.includes("better")));

  if (isWhyMantle) {
    return {
      response: `Mantle is built on a **Modular Rollup architecture** — this is the core reason it outperforms Ethereum Mainnet for DeFi.\n\nInstead of bundling execution, settlement, and data availability into one monolithic chain (like Ethereum), Mantle separates each layer and optimizes them independently:\n\n• **Execution Layer** — high-throughput EVM-compatible transactions with 1,000+ TPS\n• **Settlement Layer** — Ethereum L1 for final security and trust\n• **Data Availability** — EigenDA, a dedicated DA layer that slashes storage costs by 90%\n\nThe result of this modular design: **complex DeFi transactions on Mantle cost 80% less than on Ethereum Mainnet**. A $200 gas fee on Ethereum becomes ~$0.05 on Mantle — making frequent compounding, rebalancing, and multi-step vault strategies economically viable for all capital sizes.\n\nThis architecture is also what powers the **Mantle Vault** (backed by CIAN) — it bridges institutional Bybit liquidity directly to Aave on-chain, giving retail users access to institutional-grade yield infrastructure. Combined with the **Surge rewards program** (where mETH holders earn bonus MNT emissions), Mantle is the most complete DeFi yield ecosystem available in March 2026.`,
      distributionLayerFacts: DISTRIBUTION_LAYER_FACTS,
    };
  }

  if (lowerMsg.includes("10%") && (lowerMsg.includes("eth") || lowerMsg.includes("meth"))) {
    return {
      response: `To achieve 10%+ APY on Mantle, I recommend a tiered strategy: Stake ETH for **mETH** (current APY ~4%), then deposit mETH into a **Mantle Rewards Station** or a **CIAN Leveraged Staking Vault** to boost yield to 12.4%.\n\nKey advantages specific to Mantle right now:\n\n• **mETH is the core asset for the Mantle Surge program** — stakers earn bonus MNT token emissions on top of staking yield, making the effective APY even higher\n• **The Mantle Vault (powered by CIAN)** bridges Bybit's institutional liquidity to Aave on-chain — giving you institutional-grade borrowing rates that retail users can't access anywhere else\n• **USDY (Ondo RWA)** is available as a low-risk alternative at 8.2% if you want to hedge your ETH exposure with Treasury-backed yield\n\nYour capital stays liquid via mETH and can be withdrawn anytime, though CIAN vault exits may take 24–48 hours during high utilization.`,
      strategy: {
        title: "mETH Staking + CIAN Vault (Surge Boosted)",
        steps: [
          "Bridge ETH to Mantle Network via the official Mantle Bridge",
          "Stake ETH → mETH on Mantle Staking (earn ~4% base APY + Surge MNT rewards)",
          "Deposit mETH into the Mantle Vault powered by CIAN — this bridges Bybit liquidity to Aave for institutional-grade rates",
          "CIAN recursively borrows against your mETH on Aave/Lendle to amplify yield",
          "Monitor health ratio dashboard — target >1.5x collateral ratio",
          "Claim Surge MNT emissions weekly + CIAN boosted rewards via dashboard",
        ],
        estimatedApy: 12.4,
        riskLevel: "medium",
        protocols: ["Mantle Staking", "CIAN Protocol", "Aave", "Lendle Finance"],
      },
      flowDiagram: {
        nodes: ["Bank/Bybit", "Mantle L2", "mETH", "Mantle Vault"],
        labels: ["Deposit capital", "Bridge via Mantle", "Stake + Surge rewards", "CIAN × Aave boost"],
        result: "12.4% APY",
      },
    };
  }

  if (lowerMsg.includes("safe") || lowerMsg.includes("rwa") || lowerMsg.includes("usdy") || lowerMsg.includes("stable")) {
    return {
      response: `For safety-first yield with Real World Asset exposure on Mantle, I recommend the **USDY RWA Vault** strategy — the cleanest institutional-grade yield on Mantle right now.\n\n**USDY** (Ondo Finance's US Dollar Yield token) is backed by short-term US Treasuries and bank deposits. It's not a protocol token — it's a tokenized T-Bill with daily NAV accrual, giving you sovereign-debt-grade safety in a DeFi wrapper.\n\nThe **Mantle Vault powered by CIAN** is the critical piece here: it bridges institutional Bybit liquidity to Aave on-chain, meaning the borrowing and lending rates you access are backed by billions in institutional capital — not retail liquidity. This is what makes the yields sustainable rather than inflated by temporary emissions.\n\nFor added upside, holding **mETH** alongside USDY qualifies you for Mantle's **Surge rewards program**, where you earn MNT token emissions as a bonus layer on top of your base yield.\n\nExpected yield: **~8.2% APY** with low risk — no leverage, no complex mechanisms, Treasury-backed.`,
      strategy: {
        title: "USDY RWA Vault (Institutional Grade)",
        steps: [
          "Bridge USDC to Mantle L2 via the official Mantle Bridge",
          "Convert USDC → USDY via Ondo Finance (accrues T-Bill yield daily, ~5.3% base)",
          "Deposit USDY into the Mantle Vault (CIAN-powered, backed by Bybit institutional liquidity on Aave)",
          "Optionally hold some mETH to qualify for Mantle Surge MNT rewards",
          "Provide USDY/USDC liquidity on Merchant Moe DEX for additional 2.9% LP fees",
          "Monitor Ondo's daily NAV — rebalance LP position monthly",
        ],
        estimatedApy: 8.2,
        riskLevel: "low",
        protocols: ["Ondo Finance", "CIAN Protocol", "Aave", "Merchant Moe"],
      },
      flowDiagram: {
        nodes: ["Bank/Bybit", "Mantle L2", "USDY Vault"],
        labels: ["Institutional liquidity", "Bridge + gas savings", "T-Bill backed RWA"],
        result: "8.2% APY",
      },
    };
  }

  if (lowerMsg.includes("mnt") || lowerMsg.includes("maximize") || lowerMsg.includes("max") || lowerMsg.includes("high")) {
    return {
      response: `For maximum returns, the **MNT Surge Liquidity Mining** strategy is the highest-yield option on Mantle right now — and it's specifically amplified by the March 2026 Surge rewards program.\n\n**mETH is the core asset of the Surge program**: by holding and deploying mETH, you earn bonus MNT token emissions on top of every other yield source. This is Mantle's strategic push to deepen mETH liquidity before the next protocol upgrade.\n\nThe **Mantle Vault powered by CIAN** bridges Bybit institutional liquidity to Aave on-chain, giving you access to borrowing rates normally reserved for institutions. This lets the vault use recursive leverage at safer rates than retail DeFi alternatives.\n\n**USDY** is woven in as a base hedge: if MNT price drops, your USDY allocation continues earning T-Bill-backed yield, reducing drawdown risk while keeping you in the Surge rewards pool.\n\nProjected yield: **~18.7% APY** (variable, driven by MNT emissions schedule). High risk — best with 30–90 day horizon when bullish on MNT.`,
      strategy: {
        title: "MNT Surge Mining (Max Yield)",
        steps: [
          "Acquire mETH via Mantle Staking — qualifies immediately for Surge MNT emission rewards",
          "Add MNT/mETH concentrated liquidity on Merchant Moe (±20% price range)",
          "Stake LP tokens in Merchant Moe Gauges to capture MNT emissions from Surge program",
          "Deposit a portion into the Mantle Vault (CIAN × Aave) for institutional leverage amplification",
          "Hold 10% in USDY as a T-Bill-backed hedge against MNT volatility",
          "Compound MNT rewards every 3–7 days — reinvest into mETH to stay in Surge tier",
        ],
        estimatedApy: 18.7,
        riskLevel: "high",
        protocols: ["Mantle Staking", "CIAN Protocol", "Aave", "Merchant Moe", "Ondo Finance"],
      },
      flowDiagram: {
        nodes: ["Bank/Bybit", "Mantle L2", "mETH + Surge", "CIAN Vault"],
        labels: ["Institutional entry", "Bridge capital", "MNT emission rewards", "Aave leverage boost"],
        result: "18.7% APY",
      },
    };
  }

  if (lowerMsg.includes("beginner") || lowerMsg.includes("start") || lowerMsg.includes("new") || lowerMsg.includes("simple")) {
    return {
      response: `Welcome to the Mantle ecosystem! For beginners, the **Simple mETH Stack** is the perfect starting point — lowest complexity, real yield, and you're automatically enrolled in Mantle's **Surge rewards program**.\n\nHere's why mETH is the best beginner asset on Mantle right now:\n\n• **mETH is the core asset of the Surge program** — just holding mETH earns you bonus MNT token emissions in March 2026, on top of the ~4.2% staking APY\n• No leverage, no impermanent loss risk, no complex mechanics\n• mETH is liquid — unstake anytime (7-day unbonding)\n\nOnce you're comfortable, the natural next step is depositing mETH into the **Mantle Vault (powered by CIAN)** — which bridges Bybit institutional liquidity to Aave on-chain to boost your yield to 12.4%. And if you want a stablecoin complement, **USDY** (Ondo Finance, T-Bill backed) gives you 8.2% APY with near-zero risk.\n\nStart simple: **mETH → Surge rewards → grow from there.**`,
      strategy: {
        title: "Simple mETH + Surge Stack",
        steps: [
          "Bridge ETH to Mantle Network (mantle.xyz/bridge) — 80% cheaper gas than Ethereum",
          "Stake ETH → mETH on Mantle Staking (meth.mantle.xyz) — earn ~4.2% base APY",
          "Automatically enrolled in Mantle Surge program — earn bonus MNT emissions just for holding mETH",
          "Optional: add small USDY position via Ondo Finance for stablecoin yield (8.2% APY)",
          "When ready, upgrade to Mantle Vault (CIAN × Aave) to boost to 12.4%",
        ],
        estimatedApy: 4.2,
        riskLevel: "low",
        protocols: ["Mantle Staking", "Ondo Finance"],
      },
      flowDiagram: {
        nodes: ["Bank/Bybit", "Mantle L2", "mETH"],
        labels: ["Your capital", "Bridge (low gas)", "Stake + Surge rewards"],
        result: "4.2% APY + MNT",
      },
    };
  }

  return {
    response: `I've analyzed your request for the Mantle ecosystem. Based on current market conditions and the **March 2026 Surge roadmap**, here's my recommended starting framework:\n\nThe **Balanced Yield Portfolio** combines Mantle's three core yield pillars:\n\n1. **mETH staking** — the foundation of the Surge rewards program. Every mETH position earns bonus MNT emissions, making it the highest-priority asset to hold on Mantle right now.\n\n2. **USDY (Ondo RWA)** — US Treasury-backed yield at 8.2% APY. The Mantle Vault powered by CIAN bridges Bybit institutional liquidity to Aave on-chain, making the rates institutional-grade and sustainable.\n\n3. **MNT/mETH LP on Merchant Moe** — captures trading fees plus Surge emissions on top.\n\nYou can also ask me specifically:\n- "I want 10% yield on my ETH"\n- "What's the safest RWA yield on Mantle?"\n- "How do I maximize MNT returns with Surge?"\n- "I'm a beginner, where do I start?"`,
    strategy: {
      title: "Balanced Yield Portfolio (Surge Aligned)",
      steps: [
        "Allocate 40% to mETH staking — core Surge program asset, earns MNT emissions",
        "Allocate 30% to USDY via Ondo Finance — T-Bill backed RWA, 8.2% APY via CIAN Vault",
        "Allocate 20% to MNT/mETH LP on Merchant Moe — Surge-boosted emissions + fees",
        "Keep 10% as dry powder in USDC for opportunistic plays",
        "Mantle Vault (CIAN × Aave) bridges Bybit institutional liquidity for all positions",
        "Rebalance quarterly — adjust mETH weight if Surge emissions increase",
      ],
      estimatedApy: 9.8,
      riskLevel: "medium",
      protocols: ["Mantle Staking", "CIAN Protocol", "Aave", "Ondo Finance", "Merchant Moe"],
    },
    flowDiagram: {
      nodes: ["Bank/Bybit", "Mantle L2", "mETH + USDY"],
      labels: ["Institutional entry", "80% gas savings", "Surge + RWA yield"],
      result: "~9.8% APY",
    },
  };
}

router.post("/ai/chat", (req, res) => {
  try {
    const body = SendChatMessageBody.parse(req.body);
    const { response, strategy, distributionLayerFacts, flowDiagram } = generateMantleStrategy(body.message);

    const result = SendChatMessageResponse.parse({
      message: response,
      strategy: strategy ?? undefined,
      distributionLayerFacts: distributionLayerFacts ?? undefined,
      flowDiagram: flowDiagram ?? undefined,
      timestamp: new Date().toISOString(),
    });

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error in AI chat");
    res.status(400).json({ error: "Invalid request" });
  }
});

export default router;
