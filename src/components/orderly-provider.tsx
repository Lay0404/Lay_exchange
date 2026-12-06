"use client";

import { useMemo, type ReactNode } from "react";
import { OrderlyAppProvider } from "@orderly.network/react-app";
import { WalletConnectorProvider } from "@orderly.network/wallet-connector";
import walletConnect from "@web3-onboard/walletconnect";

export function OrderlyProvider({ children }: { children: ReactNode }) {
  const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

  const evmWallets = useMemo(() => {
    if (!projectId) return [];
    return [
      walletConnect({
        projectId,
        dappUrl: typeof window !== "undefined" ? window.location.origin : "",
        qrModalOptions: { themeMode: "dark" },
      }),
    ];
  }, [projectId]);

  return (
    <WalletConnectorProvider
      evmInitial={{
        options: {
          wallets: evmWallets,
          appMetadata: {
            name: "EXP DEX",
            description: "EXP Perpetual Trading",
            icon: "",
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
