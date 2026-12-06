"use client";

import type { ReactNode } from "react";
import { OrderlyAppProvider } from "@orderly.network/react-app";
import { WalletConnectorProvider } from "@orderly.network/wallet-connector";

export function OrderlyProvider({ children }: { children: ReactNode }) {
  return (
    <WalletConnectorProvider>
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
