---
title: Peg & PI controller
sidebar_position: 2
---

# Peg & PI controller

> 🚧 **Stub — Pass 3.**

Will explain (without proofs):

- The two prices: **par** (the protocol's reference) and **market price** (the TWAP from `MarketOracle`).
- `RateParControl` runs a classical PI loop on `error = market_price − par`, with deadband, output clamping, and integral memory.
- The output drives the **redemption rate** that moves par over time. RD trading above par produces negative drift; RD below par produces positive drift.
- The `Control` library is the generic PI primitive; `RateParControl` instantiates it with protocol parameters.
- `Aggregator` adds **per-branch delta-rate offsets** driven by **debt-utilization EMAs**, so branches with stressed utilization adjust faster.
- Update cadence: drips run on `DRIP_INTERVAL = 2 hours` / `DRIP_INTERVAL_2 = 8 hours` and pay a small **keeper reward**.

Refers out to the whitepaper (`/papers/`) for stability analysis and simulation results.

Cross-links: [Interest model](./interest-model.md), [Oracles](./oracles.md).
