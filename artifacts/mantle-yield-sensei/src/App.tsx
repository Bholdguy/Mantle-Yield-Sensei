/**
 * App — root component and provider tree.
 *
 * Nests providers in dependency order:
 *   WagmiProvider (wallet state) →
 *   QueryClientProvider (server state) →
 *   RainbowKitProvider (wallet UI, emerald accent) →
 *   TooltipProvider →
 *   WouterRouter (SPA routing with BASE_URL prefix for Replit proxy)
 *
 * A single QueryClient instance is shared across the entire app with
 * aggressive caching disabled (retry: 1, no refetch-on-focus) to keep
 * market data fresh via explicit polling intervals.
 */
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { wagmiConfig } from "@/lib/wagmi";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";
import "@rainbow-me/rainbowkit/styles.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: "#00ff88",
            accentColorForeground: "#0a0a0f",
            borderRadius: "large",
            overlayBlur: "large",
          })}
        >
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
