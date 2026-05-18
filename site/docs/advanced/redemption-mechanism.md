---
title: Redemption mechanism
sidebar_position: 4
---

# Redemption mechanism

> 🚧 **Stub — Pass 3.** Reflects the `redemption_refactor` design.

Will cover, contract-grounded:

- `Aggregator.redeemCollateral()` is the entry point: it computes per-branch RD allocations using each branch's **unshielded-debt EMA** as a weight, then iterates the active (non-shutdown) branches calling each branch's `Redemptions.redeemCollateral()` directly.
- Branch redemption walks the **unshielded** `SortedTroves` list in ascending ICR order, then the **shielded** list once the unshielded supply within the branch is exhausted (in shutdown mode).
- Trove-level state machine: `RedemptionLot`, `RedemptionCursor`, partial-redemption hint, the local-reinsert vs end-reinsert modes (`mode = 0 / 1 / 2`).
- Skipped troves: below-MCR, mini-dwarf, oracle-failure pricing.
- The redemption fee: how it's computed, where it goes (`GlobalFeeRouter` → FEE stakers).
- The bootstrap-period guard.
- Risk: a revert in one branch reverts the whole tx — link to the [Risks](./risks.md) page.

Cross-links: [Redemption (user view)](../rd/redemption.md), [Shutdown](./shutdown.md).
