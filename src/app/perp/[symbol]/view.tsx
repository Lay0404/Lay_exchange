"use client";

import { TradingPage } from "@orderly.network/trading";
import TradingViewReplacement from "./TradingViewReplacement";

export default function PerpetualView({ symbol }: { symbol: string }) {
  return (
    <main className="exp-shell">
      <header className="exp-header">
        <a className="exp-brand" href="/">EXP</a>
        <span className="exp-network">ORDERLY TESTNET</span>
        <span className="exp-header-note">PERPETUALS</span>
      </header>
      <section className="exp-trading">
        <TradingPage
          symbol={symbol}
          tradingViewConfig={{ library_path: "" }}
        />
        <TradingViewReplacement symbol={symbol} />
      </section>
    </main>
  );
}
