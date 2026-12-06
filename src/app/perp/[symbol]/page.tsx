"use client";

import { TradingPage } from "@orderly.network/trading";

export default function PerpetualPage({ params }: { params: { symbol: string } }) {
  return (
    <main className="exp-shell">
      <header className="exp-header">
        <a className="exp-brand" href="/">EXP</a>
        <span className="exp-network">ORDERLY TESTNET</span>
        <span className="exp-header-note">PERPETUALS</span>
      </header>
      <section className="exp-trading">
        <TradingPage
          symbol={params.symbol || "PERP_ETH_USDC"}
          tradingViewConfig={{ library_path: "" }}
        />
      </section>
    </main>
  );
}
