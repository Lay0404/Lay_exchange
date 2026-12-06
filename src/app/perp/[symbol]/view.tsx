"use client";

import { TradingPage, TradingFeatures } from "@orderly.network/trading";
import LightweightChart from "./LightweightChart";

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
          overrideFeatures={{
            [TradingFeatures.Kline]: <LightweightChart symbol={symbol} />,
          }}
        />
      </section>
    </main>
  );
}
