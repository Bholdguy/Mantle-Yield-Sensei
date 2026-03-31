/**
 * WalletButton — RainbowKit wallet connect / account control.
 *
 * Two visual states:
 *   - Disconnected: purple glow-pulse button that opens the RainbowKit
 *     connect modal. Pulsing animation acts as a contextual nudge.
 *   - Connected: emerald button showing the truncated wallet address that
 *     opens the RainbowKit account modal for network switching / disconnect.
 */
import { motion } from "framer-motion";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Wallet } from "lucide-react";

export function WalletButton() {
  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openConnectModal,
        mounted,
      }) => {
        const ready = mounted;
        const connected = ready && account && chain;

        return (
          <div
            {...(!ready && {
              "aria-hidden": true,
              style: { opacity: 0, pointerEvents: "none", userSelect: "none" },
            })}
          >
            {connected ? (
              <button
                onClick={openAccountModal}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                style={{
                  background: "rgba(0,255,136,0.10)",
                  border: "1px solid rgba(0,255,136,0.30)",
                  color: "#00ff88",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#00ff88", boxShadow: "0 0 6px #00ff88" }}
                />
                <span className="font-mono">
                  {account.address.slice(0, 6)}…{account.address.slice(-4)}
                </span>
              </button>
            ) : (
              <motion.button
                onClick={openConnectModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                style={{
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.40)",
                  color: "#a78bfa",
                }}
                animate={{
                  boxShadow: [
                    "0 0 8px rgba(124,58,237,0.15), 0 0 0px rgba(124,58,237,0)",
                    "0 0 18px rgba(124,58,237,0.45), 0 0 32px rgba(124,58,237,0.15)",
                    "0 0 8px rgba(124,58,237,0.15), 0 0 0px rgba(124,58,237,0)",
                  ],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 1.2,
                }}
                whileHover={{ scale: 1.03, boxShadow: "0 0 22px rgba(124,58,237,0.55)" }}
                whileTap={{ scale: 0.97 }}
              >
                <Wallet size={13} />
                Connect Wallet
              </motion.button>
            )}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
