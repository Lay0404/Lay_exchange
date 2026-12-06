"use client";

import { useMemo, type ReactNode } from "react";
import { OrderlyAppProvider } from "@orderly.network/react-app";
import { WalletConnectorProvider } from "@orderly.network/wallet-connector";
import walletConnect from "@web3-onboard/walletconnect";

export function OrderlyProvider({ children }: { children: ReactNode }) {
  const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;
  const dappUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const evmWallets = useMemo(() => {
    if (!projectId) return [];
    return [
      walletConnect({
        projectId,
        dappUrl,
        qrModalOptions: { themeMode: "dark" },
      }),
    ];
  }, [projectId, dappUrl]);

  return (
    <WalletConnectorProvider
      evmInitial={{
        options: {
          wallets: evmWallets,
          appMetadata: {
            name: "EXP DEX",
            description: "EXP Perpetual Trading",
            icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" rx="14" fill="#111827"/><text x="32" y="42" font-size="30" font-family="Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#ffffff">E</text></svg>',
            explore: "https://github.com/Lay0404/Lay_exchange",
          },
          connect: { autoConnectLastWallet: true },
          accountCenter: {
            desktop: { enabled: false },
            mobile: { enabled: false },
          },
        },
      }}
    >
      <OrderlyAppProvider
        brokerId="exp_asset"
        brokerName="EXP"
        networkId="testnet"
      >
        {children}
      </OrderlyAppProvider>
    </WalletConnectorProvider>
  );
}
