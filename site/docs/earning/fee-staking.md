---
title: FEE staking
sidebar_position: 3
---

# FEE staking

> 🚧 **Stub — Pass 2.**

Will cover:

- FEE staking captures a share of protocol fees (borrow fees + redemption fees) routed through the `GlobalFeeRouter`.
- **Tiered stakes**: longer lockup tiers earn a larger share of fees. The first deposit picks a tier; topping up uses `stake`, switching tier uses `stakeWithTier`. Expired positions can be topped up only via `stakeWithTier`, not `stake`.
- Reward asset: protocol fees are paid out in RD and collateral.
- Unstaking and claiming.

Cross-link: [Fees](../advanced/fees.md).
