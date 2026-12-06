"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import LightweightChart from "./LightweightChart";

export default function TradingViewReplacement({ symbol }: { symbol: string }) {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let originalPosition = "";
    const attach = () => {
      const element = document.querySelector<HTMLElement>(
        ".oui-trading-tradingview-container",
      );
      if (!element) return false;
      originalPosition = element.style.position;
      element.style.position = "relative";
      setTarget(element);
      return true;
    };

    if (attach()) {
      return () => {
        const element = document.querySelector<HTMLElement>(
          ".oui-trading-tradingview-container",
        );
        if (element) element.style.position = originalPosition;
      };
    }

    const observer = new MutationObserver(() => {
      if (attach()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      const element = document.querySelector<HTMLElement>(
        ".oui-trading-tradingview-container",
      );
      if (element) element.style.position = originalPosition;
    };
  }, []);

  if (!target) return null;

  return createPortal(
    <div className="exp-chart-portal">
      <LightweightChart symbol={symbol} />
    </div>,
    target,
  );
}
