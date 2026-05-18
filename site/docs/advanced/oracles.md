---
title: Oracles
sidebar_position: 6
---

# Oracles

> 🚧 **Stub — Pass 3.**

Two oracle systems, with different jobs:

- **`PriceFeed`** (per branch) — collateral USD pricing for liquidations, redemptions, and ICR/TCR. Built on Chainlink + Redstone with composite feeds for derivatives:
  - `WETHPriceFeed`, `WBTCPriceFeed`, `WSTETHPriceFeed`, `RETHPriceFeed`
  - `CompositePriceFeed`, `ChainlinkPriceFeed`, `RedstonePriceFeed`
  - Staleness, fallback, and oracle-failure pricing modes.
- **`MarketOracle`** — RD/USD market price feeding `RateParControl`. Built as a Balancer hook with Uniswap-style TWAP/TWAL on finalized observations. Section will incorporate the finalized-observations design (`_MIN_PRICE_AGE`, why same-block reads are hardened).

Cross-links: [Peg & PI controller](./peg-controller.md), [Risks](./risks.md).
