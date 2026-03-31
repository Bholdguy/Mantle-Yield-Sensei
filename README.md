# Yield-Sensei: The AI Concierge for Mantle

> *Built by a Human. Accelerated by AI. Deployed on Mantle.*

---

## The Problem: DeFi Cognitive Overload

You have capital. You know DeFi yields exist. But the moment you open a DeFi dashboard, the experience is the same every time: seventeen protocols, six token standards, contradictory APY numbers, and zero guidance on where to actually start.

The journey looks like this:

```
HEADACHE → Research paralysis → Missed yield windows → Anxiety → Nothing deployed
STRATEGY → One clear path → Specific steps → Confident execution → Capital working
```

**Yield-Sensei exists to move users from the first row to the second.**

It is not another protocol aggregator. It is a DeFi concierge — an AI that understands the Mantle ecosystem deeply, speaks plainly, and shows you exactly how your capital should move.

---

## What It Does

### Two Panels. One Decision.

The interface is deliberately split:

**Left — The Conversation**
An AI chat powered by GPT, fine-tuned on Mantle ecosystem knowledge. Ask anything — "What's the safest yield?", "How does the CIAN Vault work?", "Why Mantle over Ethereum mainnet?" — and receive a structured strategy response, not a generic answer.

**Right — The Dashboard**
Live market data for $MNT, $mETH, and $USDY. Real prices. Real APY. Real TVL. Animated sparklines that update every 3 seconds.

---

## Core Features

### The Purple Strategy vs. The Emerald Dashboard

The Portfolio Sidebar uses a deliberate two-color language:

| Color | Meaning | State |
|-------|---------|-------|
| **Purple (`#7c3aed`)** | Ideal allocation — Sensei's recommendation | "Target Alloc" badge |
| **Emerald (`#00ff88`)** | Your live position — real wallet data | "Live" badge with pulse dot |

By default, the sidebar shows a **Recommended Mantle Strategy (Sample)** — a target allocation across mETH (40%), USDY (25%), and MNT (35%) — with badges clearly marking it as a template, not live data.

Connect your wallet and it switches automatically to **My Live Portfolio**, with a tab toggle so you can flip between your actual position and Sensei's recommended allocation side-by-side.

### Deterministic AI Response Logic

Every AI response is structured. Not freeform text. The backend forces GPT to return a validated JSON object containing:

- `message` — narrative explanation with bold formatting
- `strategy` — title, step-by-step instructions, estimated APY, risk level, protocol list
- `flowDiagram` — capital flow path (e.g. `Bank/Bybit → Mantle L2 → mETH → CIAN Vault = 12.4% APY`)
- `distributionLayerFacts` — Mantle architecture deep-dives, on demand

This means no hallucinated protocol names. No vague "consider diversifying" answers. The AI is constrained to produce actionable, Mantle-specific output every time.

### Mantle Vault Security Monitoring

The **Vault Status** component surfaces real-time health signals for the Mantle Vault (CIAN × Aave architecture):

- **LIVE** indicator — confirms the Distribution Layer is operational
- **SECURE** badge — signals the bridge between Bybit institutional liquidity and Aave on Mantle is healthy
- Network health score updated on each render cycle

### Wallet-Aware Portfolio States

Three distinct wallet states, each with appropriate UI:

1. **Disconnected** — Strategy template with "Target Alloc" badges. Connect Wallet button pulses softly to signal the next step.
2. **Connected, empty** — Clean empty-state with a "Deposit MNT" CTA and a context-aware Sensei Note about bridging ETH to Mantle.
3. **Connected, funded** — Live holdings with "Live" badges, emerald accent, daily earnings counter, and yield optimization insight.

---

## The Mantle Ecosystem, Explained

Yield-Sensei is built around three core Mantle yield primitives:

| Asset | What It Is | Base Yield | Boosted |
|-------|-----------|------------|---------|
| **mETH** | Mantle Staked ETH — liquid ETH staking | ~3.4% APR | +Surge program MNT emissions |
| **USDY** | Ondo Finance RWA stablecoin backed by US Treasuries | ~3.5% APY | Institutional-grade safety |
| **Mantle Vault** | CIAN × Aave — bridges Bybit liquidity to on-chain recursive strategies | 8–12% APY | CIAN leverage engine |

Mantle Network enables all of this at **80% lower gas fees than Ethereum mainnet**, with EVM-equivalent compatibility and 1,000+ TPS via modular rollup architecture.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Monorepo** | pnpm workspaces, TypeScript 5.9 |
| **Frontend** | React 19, Vite, Tailwind CSS v4, Framer Motion |
| **Wallet** | RainbowKit v2 + Wagmi v2 + Viem — Mantle chain (ID 5000) |
| **AI** | OpenAI GPT-5.2 via Replit AI Integrations, structured `json_object` output |
| **Backend** | Express 5 + Zod validation, esbuild bundle |
| **Development** | Replit (cloud IDE + AI acceleration + one-click deploy) |
| **Design System** | Glassmorphism, `backdrop-filter: blur(20px)`, emerald + deep purple palette |

---

## How to Use

### 1. Open the App

Navigate to the deployed URL. The two-panel layout loads immediately — no login required.

### 2. Ask the Sensei

Click any suggested prompt ("Why Mantle?", "What's the safest RWA yield?") or type a custom question in the input field. The AI responds in 3–8 seconds with a full strategy breakdown, flow diagram, and step-by-step action plan.

### 3. Connect Your Wallet

Click the **Connect Wallet** button in the top-left header (it pulses gently as a nudge). Choose your wallet — MetaMask or any injected browser wallet works. The app is configured for **Mantle Mainnet (Chain ID 5000)**.

### 4. Compare Strategy vs. Reality

Once connected, the Portfolio Sidebar shows your actual wallet state. Use the **My Wallet / Sensei's Pick** tab toggle to compare your current holdings against the recommended target allocation.

### 5. Follow the Flow

Each AI strategy response includes an animated **Flow Diagram** showing the exact capital path:

```
[Bank/Bybit] → [Mantle L2] → [mETH] → [CIAN Vault] = 12.4% APY
```

Follow the steps in the Strategy Card to execute.

---

## Local Development

```bash
# Clone and install
git clone https://github.com/your-username/yield-sensei.git
cd yield-sensei
pnpm install

# Set environment variables
cp .env.example .env
# Add your OpenAI API key (via Replit AI Integrations or directly)

# Start API server
pnpm --filter @workspace/api-server run dev

# Start frontend
pnpm --filter @workspace/mantle-yield-sensei run dev
```

Required environment variables:
```
AI_INTEGRATIONS_OPENAI_BASE_URL=<from Replit AI Integrations>
AI_INTEGRATIONS_OPENAI_API_KEY=<from Replit AI Integrations>
SESSION_SECRET=<any random string>
```

---

## Project Structure

```
yield-sensei/
├── artifacts/
│   ├── api-server/          # Express 5 API — /api/ai/chat, /api/market/prices
│   └── mantle-yield-sensei/ # React + Vite frontend
│       └── src/
│           ├── components/
│           │   ├── ChatPanel.tsx        # AI conversation interface
│           │   ├── MarketPanel.tsx      # Live yield dashboard
│           │   ├── PortfolioSidebar.tsx # Strategy vs Live wallet states
│           │   ├── FlowDiagram.tsx      # Animated capital flow viz
│           │   ├── WalletButton.tsx     # RainbowKit wallet connect
│           │   └── VaultStatus.tsx      # Mantle Vault health monitor
│           └── lib/
│               └── wagmi.ts             # Mantle chain config
├── lib/
│   ├── api-zod/             # Zod schemas from OpenAPI spec
│   └── integrations-openai-ai-server/ # OpenAI client
└── pnpm-workspace.yaml
```

---

## The Builder's Note

This project started as a narrative exercise: *what if DeFi had a concierge instead of a dashboard?*

The answer is Yield-Sensei. Every design decision traces back to that original framing — from the AI response format (structured, never vague) to the color language (purple = aspiration, emerald = reality) to the empty wallet state (not an error, an invitation).

Built on Replit. Shipped in a hackathon window. Powered by the belief that clarity is the rarest DeFi feature.

---

*MIT License · Built on Mantle · Powered by Replit*
