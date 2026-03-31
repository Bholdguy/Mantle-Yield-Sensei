/**
 * useLiveMarketData — polls the market prices endpoint every 3 seconds
 * and provides a graceful fallback if the API is temporarily unavailable.
 *
 * Returns the standard React Query result shape augmented with
 * `isUsingMock: boolean` so callers can display a subtle indicator when
 * live data is not yet available.
 */
import { useGetMarketPrices } from "@workspace/api-client-react";
import { type MarketData } from "@workspace/api-client-react/src/generated/api.schemas";

/**
 * Static fallback data used when the API is unreachable.
 * Values are seeded from realistic Mantle ecosystem snapshots so the UI
 * remains visually accurate even before the first successful fetch.
 */
const MOCK_FALLBACK_DATA: MarketData = {
  timestamp: new Date().toISOString(),
  tokens: [
    {
      symbol: "MNT",
      name: "Mantle",
      price: 0.84,
      change24h: 4.2,
      apy: 18.5,
      tvl: 1_450_000_000,
      volume24h: 250_000_000,
    },
    {
      symbol: "mETH",
      name: "Mantle Staked ETH",
      price: 3450.20,
      change24h: 1.8,
      apy: 7.2,
      tvl: 2_100_000_000,
      volume24h: 120_000_000,
    },
    {
      symbol: "USDY",
      name: "Ondo US Dollar Yield",
      price: 1.05,
      change24h: 0.01,
      apy: 5.4,
      tvl: 850_000_000,
      volume24h: 45_000_000,
    },
  ],
};

export function useLiveMarketData() {
  const query = useGetMarketPrices({
    query: {
      refetchInterval: 3000, // 3-second polling interval for live dashboard feel
      retry: 1,
    },
  });

  // Apply minimal noise to fallback data so sparklines animate naturally
  const displayData =
    query.isError || !query.data
      ? {
          ...MOCK_FALLBACK_DATA,
          tokens: MOCK_FALLBACK_DATA.tokens.map((t) => ({
            ...t,
            price: t.price * (1 + (Math.random() * 0.002 - 0.001)),
            change24h: t.change24h + (Math.random() * 0.2 - 0.1),
          })),
        }
      : query.data;

  return {
    ...query,
    data: displayData,
    /** True when the API is unavailable and fallback values are being shown. */
    isUsingMock: query.isError || !query.data,
  };
}
