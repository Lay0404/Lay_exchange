import PerpetualView from "./view";

type Props = {
  params: Promise<{ symbol: string }>;
};

export default async function PerpetualPage({ params }: Props) {
  const { symbol } = await params;
  return <PerpetualView symbol={symbol || "PERP_ETH_USDC"} />;
}
