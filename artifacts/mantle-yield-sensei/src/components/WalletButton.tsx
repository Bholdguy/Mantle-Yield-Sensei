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
              <button
                onClick={openConnectModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.40)",
                  color: "#a78bfa",
                  boxShadow: "0 0 12px rgba(124,58,237,0.15)",
                }}
              >
                <Wallet size={13} />
                Connect Wallet
              </button>
            )}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
}
