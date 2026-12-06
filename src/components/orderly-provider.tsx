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
