/**
 * Wagmi + RainbowKit configuration for the Mantle ecosystem.
 *
 * Defines the Mantle Mainnet chain (ID 5000) using viem's defineChain so
 * RainbowKit can display the correct network name, symbol, RPC endpoint,
 * and block explorer. The wagmiConfig is consumed by WagmiProvider in
 * App.tsx and is the single source of truth for all wallet interactions.
 */
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { defineChain } from "viem";

/**
 * Mantle Mainnet chain definition.
 * Chain ID 5000 — EVM-equivalent L2 rollup with 80% lower gas than Ethereum.
 */
export const mantle = defineChain({
  id: 5000,
  name: "Mantle",
  nativeCurrency: { name: "Mantle", symbol: "MNT", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://rpc.mantle.xyz"] },
    public:  { http: ["https://rpc.mantle.xyz"] },
  },
  blockExplorers: {
    default: { name: "Mantle Explorer", url: "https://explorer.mantle.xyz" },
  },
});

/**
 * RainbowKit-generated wagmi config scoped to Mantle only.
 * SSR is disabled — this is a fully client-side SPA.
 */
export const wagmiConfig = getDefaultConfig({
  appName: "Mantle Yield-Sensei",
  projectId: "mantle-yield-sensei-demo",
  chains: [mantle],
  ssr: false,
});
