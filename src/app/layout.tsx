import type { Metadata } from "next";
import { OrderlyProvider } from "@/components/orderly-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "EXP | Perpetual DEX",
  description: "EXP perpetual futures trading on Orderly testnet."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <OrderlyProvider>{children}</OrderlyProvider>
      </body>
    </html>
  );
}
