# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── mantle-yield-sensei/ # AI Wealth Manager frontend (React + Vite)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Mantle Yield-Sensei

High-fidelity AI Wealth Manager for the Mantle DeFi ecosystem.

### Features
- **Real AI Chat** — Powered by OpenAI GPT via Replit AI Integrations; returns structured JSON with message, flowDiagram, strategy, distributionLayerFacts
- **Live Yield Dashboard** — Real-time mock prices for $MNT, $mETH, USDY with sparklines, APY, TVL, volume (polls every 3s)
- **Strategy Cards** — AI response includes structured strategy card with steps, estimated APY, risk level, protocol tags
- **Flow Diagrams** — Animated capital flow visualizations (Bank/Bybit → Mantle L2 → venue = APY)
- **RainbowKit Wallet** — Connect wallet button in chat header; when connected, shows live portfolio breakdown (mETH, USDY, MNT with Surge badge, daily earnings, Sensei insight)
- **PromptLog** — Engineering directive toggle panel in chat header
- **Suggested Prompts** — Starter queries for common use cases

### Wallet Integration
- RainbowKit ^2.2.10 + wagmi ^2.19.5 + viem ^2.47.6
- Mantle chain (chainId 5000) configured via `viem/defineChain`
- ConnectedPortfolio component shows in right panel when wallet is connected
- WalletButton in ChatPanel header (purple when disconnected, emerald when connected)
- Note: WalletConnect cloud features require a registered projectId at cloud.walletconnect.com; browser extension wallets (MetaMask) work without it

### AI Route (`POST /api/ai/chat`)
- Uses OpenAI GPT-5.2 via `@workspace/integrations-openai-ai-server`
- `response_format: { type: "json_object" }` with Zod validation
- Falls back to hardcoded response if OpenAI fails
- Structured output: `{ message, strategy?, flowDiagram?, distributionLayerFacts? }`

### Design
- Dark mode (#0a0a0f background)
- Emerald (#00ff88) primary accent
- Deep purple (#7c3aed) secondary accent
- Glassmorphism cards (backdrop-filter blur)
- Framer Motion animations

### API Endpoints
- `POST /api/ai/chat` — AI wealth strategy generation
- `GET /api/market/prices` — Live mock market data (polls every 3s)

### Frontend Packages
- framer-motion, lucide-react, recharts, clsx, tailwind-merge

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — only `.d.ts` files during typecheck; JS bundling is esbuild/vite

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly`

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes: health, ai (chat), market (prices).

### `artifacts/mantle-yield-sensei` (`@workspace/mantle-yield-sensei`)

React + Vite frontend. Deployed at `/`. Two-panel layout: chat left, dashboard right.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI 3.1 spec + Orval codegen config.

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client.
