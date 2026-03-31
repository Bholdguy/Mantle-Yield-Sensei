# Mantle Hackathon Submission — Yield-Sensei

## Project Name
**Yield-Sensei: The AI Concierge for Mantle**

## One-Line Description
An AI-powered wealth manager that converts natural-language financial intent into structured Mantle DeFi strategies — with a live wallet dashboard, capital flow diagrams, and real-time yield data.

---

## The Problem We Solved

**DeFi Cognitive Overload.**

The gap between "I want to earn yield on Mantle" and "I have deployed capital into mETH, USDY, and the CIAN Vault earning 8–12%" is not technical — it is informational. Most users abandon DeFi not because they lack funds or wallets, but because the path from intent to execution is invisible.

Yield-Sensei makes that path visible, specific, and actionable.

---

## Core Innovation: Intent-to-Execution Logic

### The Problem with Existing AI + DeFi Products

Most "AI DeFi assistants" do one of two things:
1. Return free-form text that sounds helpful but contains no executable steps
2. Surface protocol data without contextual advice

Yield-Sensei does neither. It uses a **deterministic structured output architecture**:

```
User intent (natural language)
        ↓
GPT-5.2 with JSON-mode enforcement
        ↓
Validated Zod schema response:
  { message, strategy, flowDiagram, distributionLayerFacts }
        ↓
Rendered as: narrative + step card + animated flow diagram
```

Every AI response includes:
- A **Strategy Card** with numbered steps, estimated APY, risk level, and protocol tags
- A **Flow Diagram** showing the exact capital path (e.g. `Bank/Bybit → Mantle L2 → mETH → CIAN Vault = 12.4% APY`)
- A **narrative explanation** with bold-formatted key terms

No hallucinated protocols. No vague diversification advice. Constrained, validated, actionable output.

---

## Mantle Ecosystem Integration

Yield-Sensei is built specifically around Mantle's three core yield primitives:

### mETH (Mantle Staked ETH)
- Liquid ETH staking at ~3.4% APR base
- Eligible for **Mantle Surge Program** MNT emissions
- Used as collateral in Aave on Mantle for recursive yield strategies
- Displayed with real-time price, TVL, and APY in the Live Dashboard

### USDY (Ondo Finance)
- Real World Asset stablecoin backed by short-term US Treasuries
- ~3.5% APY — institutional-grade safety profile
- Positioned as the "safe" allocation in every portfolio recommendation
- Included in all risk-adjusted strategy outputs

### Mantle Vault (CIAN × Aave)
- Bridges Bybit institutional liquidity to Aave on Mantle
- Enables recursive leverage strategies at institutional borrowing rates
- 8–12% target APY for users comfortable with smart contract exposure
- Monitored via the in-app **Vault Status** health component

### Mantle Network Advantages Surfaced to Users
- 80% lower gas fees than Ethereum mainnet (explained in "Why Mantle?" responses)
- EVM-equivalent architecture — every Ethereum protocol deploys without modification
- Modular rollup with EigenDA data availability
- The Surge Program as a native yield amplifier for mETH holders

---

## Product Architecture

### Frontend: Dual-Panel UX
- **Left panel (55%)** — AI chat interface with suggested prompts, message history, animated flow diagrams, and strategy cards
- **Right panel (45%)** — Live yield dashboard with real-time price cards, sparklines, Active Protocols, Portfolio Sidebar, and Vault Status

### Portfolio Sidebar: Three-State Wallet UX
This was the most deliberate UX decision in the project:

| State | Label | Color Language | AI Insight |
|-------|-------|---------------|------------|
| No wallet | "Recommended Mantle Strategy (Sample)" | Purple — aspiration | "This allocation maximizes mETH staking and USDY RWA yield." |
| Connected, empty | "My Live Portfolio" — Empty State | Emerald — reality | "I see your wallet is ready. Would you like to bridge ETH to Mantle?" |
| Connected, funded | "My Live Portfolio" — Live Holdings | Emerald with Live badge | Yield optimization tip specific to holdings |

The **tab toggle** (My Wallet / Sensei's Pick) lets users compare their real position against the AI's recommended allocation in a single click.

### AI System Design
- Model: GPT-5.2 via Replit AI Integrations (no API key management required)
- Prompt engineering: System prompt with 8 Mantle-specific facts, JSON output constraints, and explicit field definitions
- Schema validation: Zod parses every response before it reaches the frontend
- Fallback: Hardcoded response if the AI call fails — users never see an error

### Wallet Integration
- RainbowKit v2 + Wagmi v2 + Viem
- Mantle Mainnet (Chain ID 5000) configured via `viem/defineChain`
- `useBalance` hook detects wallet funding state for empty vs. live portfolio rendering
- Connect Wallet button pulses softly (Framer Motion glow animation) as a contextual nudge

---

## Design Philosophy

**Color as Signal:**
Every color choice is functional, not decorative.
- `#7c3aed` (purple) = aspiration, strategy, template
- `#00ff88` (emerald) = live data, confirmed state, success
- Glassmorphism + `backdrop-filter: blur(20px)` = depth without noise

**Reducing to the Essential:**
The app has no settings page, no wallet history, no swap interface. Every surface points toward one action: understand the strategy, connect, deploy.

**The Nudge vs. The Push:**
The Connect Wallet button doesn't demand attention — it pulses once every 4 seconds. The empty wallet state doesn't show an error — it extends an invitation. Every negative state is reframed as a beginning.

---

## Technical Stack

| Component | Technology |
|-----------|-----------|
| Monorepo | pnpm workspaces |
| Frontend | React 19 + Vite + Tailwind CSS v4 |
| Animations | Framer Motion |
| Wallet | RainbowKit v2 + Wagmi v2 + Viem |
| Backend | Express 5 + TypeScript |
| Validation | Zod (OpenAPI-generated schemas) |
| AI | OpenAI GPT-5.2 (structured JSON output mode) |
| Development | Replit (IDE + deploy + AI integration proxy) |
| Target Chain | Mantle Mainnet (Chain ID 5000) |

---

## What's Next

1. **Real on-chain balance fetching** via Mantle RPC — replace mock holdings with actual token balances using `useReadContracts` (wagmi)
2. **Strategy execution integration** — "Deploy this strategy" button that initiates the actual token bridge/swap/stake transaction sequence
3. **Personalized yield history** — track a user's position over time relative to the Sensei's recommendations
4. **Multi-chain expansion** — extend the AI's context to cover Ethereum mainnet as a capital source, with Mantle as the yield destination

---

## Repository

[github.com/your-username/yield-sensei](https://github.com/your-username/yield-sensei)

## Live Demo

[yield-sensei.replit.app](https://yield-sensei.replit.app)

---

*Submitted to the Mantle Hackathon, 2026.*
*Built by a Human. Accelerated by AI.*
