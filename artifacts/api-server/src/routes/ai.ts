import { Router, type IRouter } from "express";
import { SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are Yield-Sensei, a DeFi expert on the Mantle Network. You know that mETH is at ~3.4% APR and USDY is a RWA stablecoin at ~3.5% APY. Use a professional yet helpful tone to suggest yield strategies involving mETH, USDY, and Aave on Mantle.

Key facts you always know:
- mETH (Mantle Staked ETH) earns ~3.4% APR base staking yield + bonus MNT emissions from the Mantle Surge program
- USDY (Ondo Finance) is a Real World Asset stablecoin backed by US Treasuries, yielding ~3.5% APY — institutional-grade safety
- The Mantle Vault (powered by CIAN) bridges Bybit institutional liquidity to Aave on Mantle — enabling recursive leverage strategies at institutional borrowing rates
- Aave on Mantle enables leveraged yield strategies using mETH as collateral
- Mantle Network runs 80% cheaper gas fees than Ethereum mainnet via its modular rollup architecture
- The Surge rewards program distributes bonus MNT emissions to mETH holders and liquidity providers
- Combined yields: mETH + CIAN vault ~8-12%, USDY RWA ~5-8%, MNT liquidity mining ~15-20%

IMPORTANT: Always respond with a valid JSON object (no markdown, no code blocks, just raw JSON) containing these fields:
{
  "message": "Your narrative response in 2-4 paragraphs. Use **bold** for key terms. Be specific with APY numbers and protocol names.",
  "strategy": {
    "title": "Strategy name",
    "steps": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
    "estimatedApy": 8.5,
    "riskLevel": "low" | "medium" | "high",
    "protocols": ["Protocol1", "Protocol2"]
  },
  "flowDiagram": {
    "nodes": ["Bank/Bybit", "Mantle L2", "mETH", "Mantle Vault"],
    "labels": ["Deposit capital", "Bridge via Mantle", "Stake + Surge", "CIAN × Aave boost"],
    "result": "12.4% APY"
  },
  "distributionLayerFacts": ["fact1", "fact2", "fact3", "fact4", "fact5"]
}

Rules:
- "strategy" is optional — include it when suggesting a specific actionable yield strategy
- "flowDiagram" is optional — include it for strategies that have a clear capital flow (use node names like "Bank/Bybit", "Mantle L2", "mETH", "USDY Vault", "Mantle Vault", "CIAN Vault", "Aave", "ETH")
- "distributionLayerFacts" is optional — include 5 short facts ONLY when asked specifically about Mantle's architecture or "why Mantle"
- flowDiagram.result should show the expected APY (e.g. "8.2% APY", "12.4% APY", "3.4% APR + Surge")
- Keep steps concise and actionable (max 7 steps)
- estimatedApy should reflect realistic current yields on Mantle`;

const DISTRIBUTION_LAYER_FACTS_FALLBACK = [
  "⚡ 80% lower gas fees than Ethereum mainnet — execute complex DeFi strategies without fee drag.",
  "🏦 Mantle's Distribution Layer bridges TradFi liquidity directly to on-chain yield via Bybit.",
  "🔗 EVM-equivalent architecture — every Ethereum protocol deploys on Mantle with zero code changes.",
  "💎 $MNT stakers govern the Distribution Layer — aligning incentives between LPs and the network.",
  "🌐 Mantle processes 1,000+ TPS with Ethereum-grade security via EigenDA data availability.",
];

router.post("/ai/chat", async (req, res) => {
  try {
    const body = SendChatMessageBody.parse(req.body);

    const historyMessages = (body.history ?? []).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    const chatMessages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...historyMessages,
      { role: "user" as const, content: body.message },
    ];

    let aiResponse: {
      message?: string;
      strategy?: {
        title: string;
        steps: string[];
        estimatedApy: number;
        riskLevel: "low" | "medium" | "high";
        protocols: string[];
      };
      flowDiagram?: {
        nodes: string[];
        labels?: string[];
        result?: string;
      };
      distributionLayerFacts?: string[];
    } = {};

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-5.2",
        max_completion_tokens: 8192,
        messages: chatMessages,
        response_format: { type: "json_object" },
      });

      const raw = completion.choices[0]?.message?.content ?? "{}";
      aiResponse = JSON.parse(raw);
    } catch (aiErr) {
      req.log.error({ aiErr }, "OpenAI call failed, using fallback");
      aiResponse = {
        message:
          "Based on current Mantle ecosystem conditions, I recommend starting with **mETH staking** for ~3.4% APR base yield, then exploring the **CIAN Vault** to amplify toward 8–12%. **USDY** (Ondo RWA) provides a safe 3.5% APY alternative backed by US Treasuries.",
      };
    }

    const result = SendChatMessageResponse.parse({
      message: aiResponse.message ?? "I'm analyzing the Mantle ecosystem for you. Please try again.",
      strategy: aiResponse.strategy ?? undefined,
      distributionLayerFacts:
        aiResponse.distributionLayerFacts?.length
          ? aiResponse.distributionLayerFacts
          : undefined,
      flowDiagram: aiResponse.flowDiagram ?? undefined,
      timestamp: new Date().toISOString(),
    });

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error in AI chat");
    res.status(400).json({ error: "Invalid request" });
  }
});

export default router;
