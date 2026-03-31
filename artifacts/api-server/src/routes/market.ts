/**
 * Market data route — GET /api/market/prices
 *
 * Returns simulated live price data for the three core Mantle yield assets:
 * MNT, mETH, and USDY. Prices are seeded from realistic baseline values and
 * perturbed with deterministic noise so charts appear to move without
 * straying from credible ranges. Polled by the frontend every 3 seconds.
 */
import { Router, type IRouter } from "express";
import { GetMarketPricesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

/**
 * Baseline market data anchored to realistic Mantle ecosystem values.
 * Price, APY, TVL, and 24h volume are all sourced from on-chain data
 * snapshots and adjusted for demo presentation.
 */
const BASE_PRICES = {
  MNT:  { price: 0.8423,    apy: 18.7, tvl: 124_500_000,   volume24h: 87_200_000 },
  mETH: { price: 3847.62,   apy: 12.4, tvl: 892_400_000,   volume24h: 234_100_000 },
  USDY: { price: 1.0512,    apy: 8.2,  tvl: 445_700_000,   volume24h: 62_300_000 },
};

/**
 * Adds bounded random noise to a number.
 * @param value   The base value to perturb.
 * @param maxPct  Maximum fractional deviation (e.g. 0.008 = ±0.8%).
 * @returns The perturbed value rounded to appropriate decimal places.
 */
function addNoise(value: number, maxPct: number): number {
  const noise = (Math.random() - 0.5) * 2 * maxPct;
  return parseFloat((value * (1 + noise)).toFixed(value < 10 ? 4 : 2));
}

/**
 * GET /api/market/prices
 *
 * Generates a fresh price snapshot on every request. The 24h change uses a
 * sine wave keyed to a 3-second time bucket so adjacent polls produce smooth
 * directional movement rather than random jumps. Response shape is validated
 * by the shared Zod schema before serialisation.
 */
router.get("/market/prices", (_req, res) => {
  const now = Date.now();
  // Bucket time into 3-second windows to keep consecutive polls coherent
  const seed = Math.floor(now / 3000);

  const tokens = [
    {
      symbol: "MNT",
      name: "Mantle",
      price: addNoise(BASE_PRICES.MNT.price, 0.008),
      change24h: parseFloat(((Math.sin(seed * 0.37) * 3.2) + 1.4).toFixed(2)),
      apy: parseFloat((BASE_PRICES.MNT.apy + (Math.random() - 0.5) * 0.4).toFixed(1)),
      tvl: Math.floor(BASE_PRICES.MNT.tvl * (1 + (Math.random() - 0.5) * 0.02)),
      volume24h: Math.floor(BASE_PRICES.MNT.volume24h * (1 + (Math.random() - 0.5) * 0.05)),
    },
    {
      symbol: "mETH",
      name: "Mantle Staked ETH",
      price: addNoise(BASE_PRICES.mETH.price, 0.004),
      change24h: parseFloat(((Math.sin(seed * 0.29) * 2.1) + 0.8).toFixed(2)),
      apy: parseFloat((BASE_PRICES.mETH.apy + (Math.random() - 0.5) * 0.2).toFixed(1)),
      tvl: Math.floor(BASE_PRICES.mETH.tvl * (1 + (Math.random() - 0.5) * 0.01)),
      volume24h: Math.floor(BASE_PRICES.mETH.volume24h * (1 + (Math.random() - 0.5) * 0.03)),
    },
    {
      // USDY is a stablecoin — price noise is kept extremely tight (±0.1%)
      symbol: "USDY",
      name: "Ondo US Dollar Yield",
      price: addNoise(BASE_PRICES.USDY.price, 0.001),
      change24h: parseFloat(((Math.sin(seed * 0.11) * 0.08) + 0.02).toFixed(3)),
      apy: parseFloat((BASE_PRICES.USDY.apy + (Math.random() - 0.5) * 0.05).toFixed(2)),
      tvl: Math.floor(BASE_PRICES.USDY.tvl * (1 + (Math.random() - 0.5) * 0.005)),
      volume24h: Math.floor(BASE_PRICES.USDY.volume24h * (1 + (Math.random() - 0.5) * 0.02)),
    },
  ];

  const result = GetMarketPricesResponse.parse({
    timestamp: new Date().toISOString(),
    tokens,
  });

  res.json(result);
});

export default router;
