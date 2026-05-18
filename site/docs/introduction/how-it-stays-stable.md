---
title: How it stays stable
sidebar_position: 2
---

# How it stays stable

> 🚧 **Stub — Pass 2.** The one-page mental model of the peg.

This page will explain, without math:

- **Par** vs. **market price** — what each is, why they can differ.
- The **PI controller**: when RD trades above par, the controller lowers the redemption rate and makes borrowing more attractive; when RD trades below par, redemptions become cheaper and arbitrage pushes the price back up.
- The **Stability Pool** as the first line of defense against undercollateralized debt.
- **Redemption** as the price-floor mechanism (RD can always be exchanged for collateral at par, modulo fees).
- Why "floating peg" — small drifts of par are a feature, not a bug, and absorb shocks the way a fixed peg cannot.

Deep dives: [PI controller](../advanced/peg-controller.md), [Redemption mechanism](../advanced/redemption-mechanism.md).
