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

const DISTRIBUTION_LAYER_FACTS = [
  "⚡ 80% lower gas fees than Ethereum mainnet — execute complex DeFi strategies without fee drag eating your yield.",
  "🏦 Mantle's Distribution Layer bridges TradFi liquidity directly to on-chain yield — institutional capital meets DeFi.",
  "🔗 EVM-equivalent architecture means every Ethereum protocol can deploy on Mantle with zero code changes.",
  "💎 $MNT stakers govern the Distribution Layer — aligning incentives between liquidity providers and the network.",
  "🌐 Mantle processes 1,000+ TPS with Ethereum-grade security via EigenDA data availability layer.",
];

function generateMantleStrategy(message: string): { response: string; strategy?: Strategy; distributionLayerFacts?: string[] } {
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
      response: `Great question. Mantle's **Distribution Layer** is what makes it the premier destination for institutional and retail yield seekers.\n\nAt its core, the Distribution Layer is a liquidity routing protocol that connects Traditional Finance (TradFi) capital — pension funds, family offices, hedge funds — directly to on-chain DeFi yield opportunities. This is the missing bridge the industry has needed.\n\nHere's why Mantle wins on infrastructure:\n\n• **80% lower gas fees** than Ethereum mainnet — a $200 Ethereum transaction costs ~$0.05 on Mantle, making frequent compounding and rebalancing economically viable\n• **EigenDA data availability** — Ethereum-equivalent security without the cost premium\n• **EVM equivalence** — every protocol live on Ethereum can deploy on Mantle with zero code changes\n• **MNT governance** — token holders direct the Distribution Layer's liquidity incentives\n\nThe result: deeper liquidity pools, tighter spreads, and higher sustainable yields than any L2 alternative. That's why $4.2B+ TVL has flowed to Mantle in under 18 months.`,
      distributionLayerFacts: DISTRIBUTION_LAYER_FACTS,
    };
  }

  if (lowerMsg.includes("10%") && (lowerMsg.includes("eth") || lowerMsg.includes("meth"))) {
    return {
      response: `Excellent goal. To achieve 10%+ yield on your ETH on Mantle Network, I recommend the **mETH Staking + CIAN Vault** strategy. Here's how it works:\n\nFirst, convert your ETH to mETH via Mantle's liquid staking protocol — this immediately earns you the base staking APY (~4.2%). Then deposit your mETH into a CIAN automated vault, which leverages recursive borrowing on Lendle to amplify your yields. The vault automatically manages health ratios to avoid liquidation.\n\nCurrent combined yield: **~12.4% APY** with medium risk profile. Your capital remains liquid via mETH and can be withdrawn anytime, though CIAN vault exits may take 24-48 hours during high utilization.`,
      strategy: {
        title: "mETH Staking + CIAN Vault",
        steps: [
          "Bridge ETH to Mantle Network via the official Mantle Bridge",
          "Stake ETH → mETH on Mantle Staking (earn 4.2% base APY)",
          "Deposit mETH into CIAN Automated Vault (vault ID: mETH-Ultra)",
          "CIAN recursively borrows against your mETH on Lendle",
          "Monitor health ratio dashboard — target >1.5x",
          "Claim boosted rewards weekly via CIAN dashboard",
        ],
        estimatedApy: 12.4,
        riskLevel: "medium",
        protocols: ["Mantle Staking", "CIAN Protocol", "Lendle Finance"],
      },
    };
  }

  if (lowerMsg.includes("safe") || lowerMsg.includes("rwa") || lowerMsg.includes("usdy") || lowerMsg.includes("stable")) {
    return {
      response: `For safety-first yield with Real World Asset exposure on Mantle, I recommend the **USDY RWA Ladder** strategy. USDY (Ondo Finance's US Dollar Yield token) is backed by short-term US Treasuries and bank deposits, giving you institutional-grade yield with minimal smart contract risk.\n\nDeploy USDC → USDY on Ondo's Mantle integration, then provide USDY/USDC liquidity on Merchant Moe. The LP fees stack on top of the underlying USDY yield. This is one of the cleanest yield sources on Mantle — no leverage, no complex mechanisms.\n\nExpected yield: **~8.2% APY** with low risk. Ideal for capital preservation with yield generation.`,
      strategy: {
        title: "USDY RWA Ladder",
        steps: [
          "Convert stablecoins to USDY via Ondo Finance on Mantle",
          "USDY accrues yield daily from US Treasury bills (5.3% base)",
          "Provide USDY/USDC liquidity on Merchant Moe DEX",
          "Earn 2.9% additional LP fees on top of USDY yield",
          "Monitor Ondo's daily NAV updates for yield accrual",
          "Rebalance LP position monthly to stay in range",
        ],
        estimatedApy: 8.2,
        riskLevel: "low",
        protocols: ["Ondo Finance", "Merchant Moe", "Mantle Bridge"],
      },
    };
  }

  if (lowerMsg.includes("mnt") || lowerMsg.includes("maximize") || lowerMsg.includes("max") || lowerMsg.includes("high")) {
    return {
      response: `For maximum MNT returns, the **MNT Liquidity Mining** strategy is currently the highest-yield option on Mantle Network. By providing MNT/mETH liquidity on Merchant Moe and staking the LP tokens in the MNT emissions program, you capture trading fees, MNT token emissions, and mETH staking yield simultaneously.\n\nWarning: This strategy has elevated impermanent loss risk due to MNT price volatility. It works best with a 30-90 day time horizon when you're bullish on MNT.\n\nProjected yield: **~18.7% APY** (variable — emissions schedule adjusts bi-weekly). High risk, high reward.`,
      strategy: {
        title: "MNT Liquidity Mining",
        steps: [
          "Acquire equal value of MNT and mETH (50/50 split)",
          "Add MNT/mETH concentrated liquidity on Merchant Moe (±20% range)",
          "Stake LP tokens in Merchant Moe Gauges to earn MNT emissions",
          "Claim and compound MNT rewards every 3-7 days",
          "Monitor price range — rebalance if MNT moves >15%",
          "Stake excess MNT in Bybit Earn for additional 3.1% APY",
        ],
        estimatedApy: 18.7,
        riskLevel: "high",
        protocols: ["Merchant Moe", "Bybit Earn", "Mantle Staking"],
      },
    };
  }

  if (lowerMsg.includes("beginner") || lowerMsg.includes("start") || lowerMsg.includes("new") || lowerMsg.includes("simple")) {
    return {
      response: `Welcome to the Mantle ecosystem! For beginners, I recommend starting with the **Simple mETH Stack** — it's the lowest-complexity path to earning solid yield with your ETH.\n\nJust stake ETH → mETH on Mantle's native staking protocol. No complex mechanics, no leverage, no impermanent loss risk. mETH is liquid — you can unstake anytime. Once comfortable, you can graduate to CIAN vaults or LP strategies.\n\nYield: **~4.2% APY** with very low risk. Think of it as a crypto savings account denominated in ETH.`,
      strategy: {
        title: "Simple mETH Staking",
        steps: [
          "Bridge ETH to Mantle Network (mantle.xyz/bridge)",
          "Connect wallet to Mantle Staking (meth.mantle.xyz)",
          "Stake ETH → receive mETH at current exchange rate",
          "mETH automatically appreciates vs ETH over time",
          "No action needed — yield accrues continuously",
          "Unstake anytime (7-day unbonding period)",
        ],
        estimatedApy: 4.2,
        riskLevel: "low",
        protocols: ["Mantle Staking"],
      },
    };
  }

  return {
    response: `I've analyzed your request for the Mantle ecosystem. Based on current market conditions, here's what I recommend:\n\nThe **Balanced Yield Portfolio** strategy diversifies across Mantle's core yield sources to optimize your risk-adjusted returns. This is the approach I recommend for most users as a starting point.\n\nYou can also try asking me specific questions like:\n- "I want 10% yield on my ETH"\n- "What's the safest RWA yield on Mantle?"\n- "How do I maximize MNT returns?"\n- "I'm a beginner, where do I start?"`,
    strategy: {
      title: "Balanced Yield Portfolio",
      steps: [
        "Allocate 40% to mETH staking for stable ETH-denominated yield",
        "Allocate 30% to USDY for RWA-backed stable yield",
        "Allocate 20% to MNT/mETH LP on Merchant Moe",
        "Keep 10% as dry powder in USDC for opportunistic plays",
        "Rebalance quarterly based on market conditions",
      ],
      estimatedApy: 9.8,
      riskLevel: "medium",
      protocols: ["Mantle Staking", "Ondo Finance", "Merchant Moe", "CIAN Protocol"],
    },
  };
}

router.post("/ai/chat", (req, res) => {
  try {
    const body = SendChatMessageBody.parse(req.body);
    const { response, strategy, distributionLayerFacts } = generateMantleStrategy(body.message);

    const result = SendChatMessageResponse.parse({
      message: response,
      strategy: strategy ?? undefined,
      distributionLayerFacts: distributionLayerFacts ?? undefined,
      timestamp: new Date().toISOString(),
    });

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error in AI chat");
    res.status(400).json({ error: "Invalid request" });
  }
});

export default router;
