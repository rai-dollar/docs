---
title: Fees
sidebar_position: 7
---

# Fees

Two kinds of protocol fees: **borrow** and **redemption**. Both flow through a two-stage router that splits them across the Stability Pool, LP staking, FEE staking, keeper rewards, and bad-debt repayment. Both routers use a PI controller to adjust the split based on utilization.

This page traces the full path. User views of the staking destinations are in [Earning](../earning/stability-pool.md).

## What gets charged

| Fee | Charged in | Origin |
|---|---|---|
| **Borrow interest** | RD | Accrued continuously via `InterestEngine.drip()`. Capitalized into trove debt. |
| **Redemption fee** | Branch collateral | Charged at the moment of redemption. Range: 0.5%–2.5% per branch. |

There is **no upfront borrow fee** (Liquity v1 had one; this protocol does not). The borrow rate accrues continuously instead.

## Stage 1: Branch `FeeRouter`

Each branch has a `FeeRouter`. When the branch's `InterestEngine` or `Redemptions` produces fee income, the branch calls `feeRouter.split(...)`. The router:

1. Sends a fraction to the branch's local **`StabilityPool`** (folded into deposit balances, growing depositor RD without their action).
2. Sends the rest to the singleton **`GlobalFeeRouter`**.

### The SP split is controlled

The fraction routed to the SP isn't constant; it adapts to **SP utilization**:

```
SP_utilization = stability_pool_balance / branch_debt
target         = 25%
deadband       = 5%
allocation_bound = [10%, 60%]
bias           = 50%
half-life of EMA = 72 hours
```

If SP utilization is **above target** (the pool is large relative to debt — depositors are over-supplied), the router routes **less** to the SP and more to global stakers.

If SP utilization is **below target** (the pool is thin — risk of unhandled liquidation), the router routes **more** to the SP, growing depositor balances faster and incentivizing fresh deposits.

The PI gains:

```
kp           = 0.5
timeConstant = 3 × half-life = 9 days
ki           = kp / timeConstant
```

Slow but steady. The router does not whipsaw the SP split day-to-day.

### Initialization

```
spAllocFrac (output) initial = 50% (the bias)
```

## Stage 2: `GlobalFeeRouter`

The singleton `GlobalFeeRouter` receives the cross-branch share. It splits across:

1. **Keeper rewards** — first call. The router tops up `keeperRewards` toward a target balance.
2. **Bad-debt repayment** — if a branch has been marked `currentUnderCollateralizedTM`, half of the staker allocation is diverted to clear that branch's debt before staker distribution.
3. **LP staking** — the BPT stakers' share, controlled via PI on **LP utilization**.
4. **FEE staking** — the remainder, to FEE stakers (across all tiers).

### Keeper rewards

```
keeperRewardsTargetBalance = 1,000 RD
keeperRewardsMinBalance    = 500 RD
```

If `keeperRewards`' RD balance is below `targetBalance`, the router routes funds there until restored. The `KeeperRewards` contract is what pays the per-second drips and oracle update rewards (drip max `425 RD`, par update max `10 RD`, etc.).

### Bad-debt repayment

```
UNDERCOLLATERALIZED_FRAC = 50%
```

When a branch has bad debt, **50% of the staker allocation** is held back and used to call `payDebt(...)` on the sink branch. Stakers receive only the remaining 50% during such periods.

This is the autonomous solvency-restoration mechanism — no admin top-up needed. The protocol slowly bleeds fees into bad-debt repair until the sink branch is healthy again.

### LP vs FEE split

The same PI-controlled allocation pattern, with different targets:

```
target_LP_utilization = 8%
deadband              = 1%
allocation_bound      = [10%, 60%]
bias                  = 50%
kp                    = 0.2
ki                    = kp / (3 × 72h)
```

`LP_utilization = total_BPT_staked × spot_BPT_USD_value / system_RD_debt`. The protocol wants ~8% of system-debt-equivalent in the AMM as paired liquidity. If it's lower, LP gets more incentive; if higher, LP gets less.

The other half goes to **FEE stakers**, distributed across the three tiers in proportion to (stake × tier_multiplier). See [FEE staking](../earning/fee-staking.md).

## Visual

```
                              ┌─────────────┐
                              │  Borrower   │ pays interest in RD
                              └──────┬──────┘
                                     │
                          ┌──────────▼─────────┐
                          │  InterestEngine    │ accrues
                          │  (per branch)      │
                          └──────────┬─────────┘
                                     │
                          ┌──────────▼─────────┐         ┌────────────┐
                          │   FeeRouter        │────────▶│ SP (this   │
                          │   (per branch)     │  ~50%   │  branch)   │
                          └──────────┬─────────┘         └────────────┘
                                     │ ~50% (PI-controlled)
                                     ▼
                          ┌──────────────────┐
                          │ GlobalFeeRouter  │
                          │  (singleton)     │
                          └──┬───┬───┬───┬───┘
                             │   │   │   │
              ┌──────────────┘   │   │   └─────────────┐
              ▼                  ▼   ▼                 ▼
       ┌─────────────┐    ┌─────────────┐   ┌─────────────┐    ┌─────────────┐
       │ Keeper      │    │ Bad debt    │   │ LP staking  │    │ FEE staking │
       │ Rewards     │    │ repayment   │   │ (BPT)       │    │ (3 tiers)   │
       │ (1000 RD    │    │ (50% of     │   │             │    │             │
       │  buffer)    │    │  stakers)   │   │             │    │             │
       └─────────────┘    └─────────────┘   └─────────────┘    └─────────────┘

                              ┌────────────┐
                              │  Redeemer  │ pays fee in collateral
                              └──────┬─────┘
                                     │
                          ┌──────────▼─────────┐
                          │   FeeRouter        │ (same path as interest)
                          └────────────────────┘
```

Borrow fees enter as RD. Redemption fees enter as collateral. Both follow the same routing, just denominated differently. FEE stakers therefore receive both RD and a basket of collateral tokens.

## Why two stages and two PI loops

- **Per-branch SP utilization is local.** A branch's SP can be over- or under-supplied independently. Putting the SP allocator on the branch's `FeeRouter` lets each branch tune its own SP incentives.
- **LP utilization is global.** One canonical pool with one TWAP, one liquidity number. So the LP allocator lives on the singleton `GlobalFeeRouter`.
- **Decoupling.** SP and LP have very different time constants. Branching them makes the controllers independently tunable without one's noise feeding into the other's loop.

## Where to dig deeper

- [FEE staking](../earning/fee-staking.md), [LP staking](../earning/lp-staking.md), [Stability Pool](../earning/stability-pool.md) — staker views of each destination.
- [Redemption mechanism](./redemption-mechanism.md) — redemption-fee origin.
- [Interest model](./interest-model.md) — borrow-rate origin.
