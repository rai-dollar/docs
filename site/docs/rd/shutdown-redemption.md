---
title: Shutdown redemption
sidebar_position: 4
---

# Shutdown redemption

> 🚧 **Stub — Pass 2.**

When a branch (or the system) is shut down, redemption mechanics change. Will cover:

- The four shutdown discount modes (oracle failure, TCR below SCR, time-based decay, etc.) and the constants that govern them — `MAX_DISCOUNT_TIME_FAILURE = 14 days`, `MAX_DISCOUNT_TIME_SCR = 1 day`, `BASE_DISCOUNT = 2%`, `MAX_DISCOUNT_ORACLE_FAILURE ≈ 99.9999%`, `MAX_DISCOUNT_TCR_BELOW_SCR = 4%`.
- What an RD holder receives per RD redeemed in each mode.
- Whether shielded troves are still protected (they are not, once shutdown is active).
- The "uniform pricing multiplier" that applies in shutdown vs the live oracle pricing in normal mode.

Deep dive: [Shutdown machinery](../advanced/shutdown.md), [Redemption mechanism](../advanced/redemption-mechanism.md).
