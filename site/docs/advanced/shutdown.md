---
title: Shutdown machinery
sidebar_position: 8
---

# Shutdown machinery

> 🚧 **Stub — Pass 3.**

Will cover:

- **Per-branch shutdown** vs **system-wide shutdown**.
- Triggers: `Aggregator.shutdownBranches()` (uses `BorrowerOperations.canShutdown()`-style flags per branch), TCR below SCR, oracle failure.
- What it disables: new borrows, Stability Pool issuance for that branch; what it preserves: redemptions, liquidation cleanup.
- The **shutdown discount schedule** for redemptions — single page; same constants used by [Shutdown redemption (user view)](../rd/shutdown-redemption.md).
- The exclusion of shutdown branches from the redemption basket weights and from cross-branch drip routing.

Cross-links: [Redemption mechanism](./redemption-mechanism.md), [Shutdown redemption](../rd/shutdown-redemption.md).
