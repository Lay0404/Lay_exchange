"use client";

import { useConfig } from "@orderly.network/hooks";
import {
  createChart,
  type IChartApi,
  type ISeriesApi,
  type SeriesDataItemTypeMap,
  type UTCTimestamp,
} from "lightweight-charts";
import { useEffect, useRef, useState } from "react";

type Klines = {
  a: number[];
  c: number[];
  h: number[];
  l: number[];
  o: number[];
  t: number[];
  v: number[];
};

export default function LightweightChart({ symbol }: { symbol: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const apiBaseUrl = useConfig("apiBaseUrl");
  const [error, setError] = useState("");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = createChart(container, {
      width: Math.max(320, container.clientWidth),
      height: Math.max(320, container.clientHeight || 440),
      layout: {
        background: { color: "#080c17" },
        textColor: "#94a3b8",
      },
      grid: {
        vertLines: { color: "#172033" },
        horzLines: { color: "#172033" },
      },
      rightPriceScale: { borderColor: "#263244" },
      timeScale: {
        borderColor: "#263244",
        timeVisible: true,
        secondsVisible: false,
      },
      localization: { locale: "zh-TW" },
    });

    const series = chart.addCandlestickSeries({
      upColor: "#16a34a",
      downColor: "#ef4444",
      borderUpColor: "#16a34a",
      borderDownColor: "#ef4444",
      wickUpColor: "#16a34a",
      wickDownColor: "#ef4444",
    });

    chartRef.current = chart;
    seriesRef.current = series;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        chart.applyOptions({
          width: Math.max(320, Math.floor(entry.contentRect.width)),
          height: Math.max(320, Math.floor(entry.contentRect.height)),
        });
      }
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!apiBaseUrl || !seriesRef.current) return;
    const controller = new AbortController();
    setError("");

    const to = Math.floor(Date.now() / 1000);
    const from = to - 7 * 24 * 60 * 60;
    const base = String(apiBaseUrl).replace(/\/$/, "");
    const url = `${base}/tv/history?symbol=${encodeURIComponent(symbol)}&resolution=60&from=${from}&to=${to}`;

    fetch(url, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`行情服務回應錯誤（${response.status}）`);
        return (await response.json()) as Klines;
      })
      .then((data) => {
        if (!Array.isArray(data.a) || !Array.isArray(data.t) || data.a.length === 0) {
          throw new Error("目前沒有可用的 K 線資料");
        }
        const candles: SeriesDataItemTypeMap["Candlestick"][] = data.a.map((_, index) => ({
          time: data.t[index] as UTCTimestamp,
          open: data.o[index],
          high: data.h[index],
          low: data.l[index],
          close: data.c[index],
        }));
        seriesRef.current?.setData(candles);
        chartRef.current?.timeScale().fitContent();
      })
      .catch((reason: unknown) => {
        if (reason instanceof Error && reason.name !== "AbortError") {
          setError(reason.message || "K 線資料載入失敗");
        }
      });

    return () => controller.abort();
  }, [apiBaseUrl, symbol]);

  return (
    <section className="exp-chart-panel">
      <div className="exp-chart-heading">
        <span>{symbol.replaceAll("_", " / ")}</span>
        <span>1H · 近 7 日</span>
      </div>
      <div ref={containerRef} className="exp-lightweight-chart" />
      {error ? <p className="exp-chart-error">{error}</p> : null}
      <p className="exp-chart-attribution">
        Charts powered by TradingView Lightweight Charts™
      </p>
    </section>
  );
}
