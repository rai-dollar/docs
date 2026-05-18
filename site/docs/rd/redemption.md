---
title: Redemption
sidebar_position: 3
---

# Redemption

> 🚧 **Stub — Pass 2.** Reflects the `redemption_refactor` design.

Will cover:

- **What it is**: any RD holder can exchange RD for collateral at par, minus a redemption fee.
- **Cross-branch basket**: a single redemption tx is split across all active branches in proportion to their **unshielded-debt EMA** weights, so no one branch can hide from redemption pressure.
- **Per-branch walk**: within a branch, redemption walks the unshielded sorted-trove list in ascending ICR order (riskiest first). Shielded troves are only touched after unshielded supply is exhausted within the branch.
- **Redemption fee**: how it's computed and where it goes (FEE stakers via the global fee router).
- **Bootstrap period** (`BOOTSTRAP_PERIOD = 14 days`): redemptions are disabled until this elapses to give the system room to settle.
- **Hints**: `redeemCollateral` takes hints to find the right entry point cheaply.
- **What gets skipped**: below-MCR troves, mini-dwarfs, oracle-failure pricing modes.

Deep dive: [Redemption mechanism](../advanced/redemption-mechanism.md).

See also: [Shutdown redemption](./shutdown-redemption.md).
