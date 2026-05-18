---
title: Architecture
sidebar_position: 1
---

# Architecture

> 🚧 **Stub — Pass 3.**

Will reproduce (with the author's permission — it's the canonical picture in `Aggregator.sol`) the high-level diagram:

```
                      ┌──────────────┐
                      │  Aggregator  │ ← Central router
                      │  - drip()    │
                      │  - redeem()  │
                      │  - quotas    │
                      └──────┬───────┘
                             │ iterates N branches
            ┌────────────────┼────────────────┐
            ▼                ▼                ▼
      ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
      │  Branch 1   │  │  Branch 2   │  │  Branch N   │
      │  (WETH)     │  │  (wstETH)   │  │  (WBTC)     │
      └──────┬──────┘  └──────┬──────┘  └──────┬──────┘
             │                │                │
      Each branch contains:
      ┌─────────────────────────────────────────────┐
      │  BorrowerOperations ←→ TroveManager         │
      │       ↕                    ↕                │
      │  ActivePool (unshielded)  Rewards           │
      │  ActivePool (shielded)    Liquidations      │
      │  DefaultPool              Redemptions       │
      │  StabilityPool            SortedTroves (×2) │
      │  CollSurplusPool          PriceFeed         │
      │  FeeRouter                MinTrove          │
      └─────────────────────────────────────────────┘

      Singletons:
      ┌──────────────────────────────────────┐
      │  RDToken    RateParControl           │
      │  FEEToken    MarketOracle            │
      │  Aggregator   GlobalFeeRouter        │
      │  LPStaking    GlobalHintHelper       │
      └──────────────────────────────────────┘
```

Then, contract by contract, will explain ownership relationships, message flow for the common user paths, and why some contracts are singletons and others are per-branch.
