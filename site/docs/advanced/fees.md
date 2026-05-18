---
title: Fees
sidebar_position: 7
---

# Fees

> 🚧 **Stub — Pass 3.**

Will follow the money:

- **Borrow fee**: paid on debt issuance, denominated in RD.
- **Redemption fee**: paid on redemption, denominated in collateral.
- **Branch-level routing**: each branch has a `FeeRouter` that classifies fees and forwards to the `GlobalFeeRouter`.
- **`GlobalFeeRouter`**: splits between FEE stakers, the Stability Pool incentive curve, FLX stakers, and any protocol reserve.
- **Keeper drip rewards**: small per-branch rewards for calling `drip()`; capped by `DRIP_MAX_REWARD = 425 RD`.
- Where the live split is configured and how/when it can change.

Cross-links: [FEE staking](../earning/fee-staking.md), [Stability Pool](../earning/stability-pool.md).
