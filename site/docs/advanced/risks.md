---
title: Risks
sidebar_position: 10
---

# Risks

> 🚧 **Stub — Pass 3.** Will adapt the existing collateral-blacklist note plus other operational risks.

Will cover:

- **Oracle staleness / failure**: how `PriceFeed` and `MarketOracle` handle stale data; what happens when they can't agree (oracle-failure pricing mode in redemptions).
- **Collateral blacklisting**: if a collateral token can blacklist protocol contracts (e.g., USDC-style), which paths break — `ActivePool`, `ActiveShieldedPool`, `DefaultPool`, `StabilityPool`, `CollSurplusPool` — and the cross-branch effect that a single-branch revert can fail a global redemption.
- **MinTrove griefing**: edge cases at the debt floor.
- **Bootstrap-period edge cases**: behaviors that change once `BOOTSTRAP_PERIOD` elapses.
- **Recovery-mode reasoning errors**: common borrower mistakes.
- **Governance / admin surface**: what is mutable and by whom.

Cross-links: [Oracles](./oracles.md), [Redemption mechanism](./redemption-mechanism.md), [Shutdown](./shutdown.md).
