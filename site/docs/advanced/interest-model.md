---
title: Interest model
sidebar_position: 3
---

# Interest model

> 🚧 **Stub — Pass 3.** Adapts the existing `docs/collateral-rate-and-borrow-rate-reference.md` from core2 plus a narrative layer.

Will cover:

- **Collateral rate** (`accumulatedRate`): the per-branch interest accrual, driven by the controller and clamped to a per-branch base rate.
- **Shield rate** (`accumulatedShieldRate`): the additional accrual that shielded troves pay; cross-subsidizes unshielded borrowers.
- **Shield pricing**: the curve, with the relevant constants (`_S1`, `_ALPHA`, `_U_MULT`, `_V_MAX`, `_SHIELD_PRICING_CONSTANT_MIN`) and a plain-English description of why it has that shape (raw shield share, branch utilization, full-shield endpoint at the −50% APR cap on unshielded).
- **Rate tables**: embedded versions of the collateral-APR-by-utilization-error tables and the borrower-APR-by-shield-share tables.
- **Drip cadence**: when interest is folded into trove debt and how this interacts with rebases.

Cross-links: [Borrow rates](../borrowing/borrow-rates.md), [Peg & PI controller](./peg-controller.md).
