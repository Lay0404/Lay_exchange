# EXP DEX

Independent perpetual futures frontend using Next.js and the official Orderly React SDK template packages.

## Configuration

- Brand: EXP
- Broker ID: `exp_asset` (must be enabled for the Orderly Builder account on Testnet)
- Broker name: `EXP`
- Network: **testnet**
- Additional EXP trading fee: none configured by this frontend; the effective fee tier is controlled by the Orderly broker configuration.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000/perp/PERP_ETH_USDC

## Before testnet trading

Verify the broker ID is registered and enabled on Testnet. Then test wallet connection, account registration, collateral/deposit, order placement, cancellation, position close, and withdrawal. Do not use mainnet until the complete checklist passes.

This is an initial integration scaffold, not a production-ready exchange. No successful build or live order flow has yet been verified. Never commit seed phrases, private keys, wallet secrets, or API private keys.
