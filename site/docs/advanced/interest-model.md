---
title: Interest model
sidebar_position: 3
---

# Interest model

This page covers how trove debt accrues over time, how the borrow rate is composed, and how shielded troves are priced. The contracts involved are `InterestEngine` (per branch), `Aggregator` (per-branch delta-rate offsets), and `RateParControl` (the system rate).

## The two accumulators

Each branch's `InterestEngine` maintains two per-second accumulators with 1e27 precision:

| Accumulator | What it accrues | Who pays it |
|---|---|---|
| `accumulatedRate` | The branch's effective interest rate | All troves on the branch |
| `accumulatedShieldRate` | An additional component for shielded troves | Shielded troves only |

A trove stores its debt as a **normalized** value (debt at deployment time, in 1e18 RD units) plus a snapshot of the accumulator(s) at the moment of its last interaction. Actual current debt is:

```
unshielded:
  actualDebt = normalizedDebt × accumulatedRate / 1e27

shielded:
  actualDebt = normalizedDebt × (accumulatedRate + premium component) / 1e27
```

The exact composition is in `InterestEngine.sol`; the user-relevant fact is that **interest accrues continuously**, and `drip()` simply moves the accumulator forward by the elapsed seconds × current rate.

## The effective per-branch rate

The per-second rate the accumulator advances at is built from three components:

```
branch_rate = system_rate × (1 + branch_delta_rate_offset)
```

- **`system_rate`** — output of `RateParControl`. Same number across the protocol. Bounded `[0.1% APR, 30% APR]`, biased at `2% APR`. See [Peg & PI controller](./peg-controller.md).
- **`branch_delta_rate_offset`** — output of the `Aggregator`'s per-branch PI loop on debt utilization. Adds to the system rate; cannot go below zero. Drives the rate higher for hot branches.

The Aggregator updates the offset based on a **72-hour-half-life EMA** of branch debt vs. a target. When the branch is utilizing more than its target share, the offset climbs. The drip interval is `2 hours` (with up to `8 hours` of catch-up).

### Realized APR ranges

A few representative slices. Numbers from the protocol-repo reference (`docs/collateral-rate-and-borrow-rate-reference.md`).

At system_rate = 2% APR base, 6-hour update window:

| Debt-utilization error | Unshielded APR |
|---|---|
| −100% to 0% | clamped at minimum (≈ 0.25%) |
| 0% (neutral) | ~2.00% |
| +5% | ~2.43% |
| +10% | ~2.86% |
| +20% | ~3.73% |
| +50% | ~6.37% |
| +100% | ~10.94% |

At system_rate = 2.5% APR base, same window: starts ~2.5% at neutral, peaks ~14% at +100% utilization.

At a higher base (controller responding to RD trading below par), all rows shift up.

## Shield pricing

The shield premium is the extra rate paid by shielded troves. It's set so that:

1. **Shielded troves subsidize unshielded troves.** A portion of what shielded troves pay flows back to unshielded as effectively negative interest.
2. **The unshielded rate can't go below a floor.** Even at full subsidy, unshielded APR is capped at `-50%` (the `_V_MAX` endpoint).
3. **Premium scales with shielded share.** A branch that's 5% shielded has a tiny premium; a branch that's 80% shielded has a much larger one.

### Constants

```
_S1 = 0.85e27                    // shield share inflection
_ALPHA = 0.5e27                  // curve steepness
_U_MULT = 2e27                   // utilization multiplier
_V_MAX = 21979552668138406918    // full-shield unshielded cap (-50% APR)
_SHIELD_PRICING_CONSTANT_MIN = 50,000e18    // anti-grief floor on TVL
```

The shape of the curve: roughly linear at low shielded share, accelerating once shielded share crosses `_S1`. Shielded troves pay more per unit of shield protection in more-crowded branches.

### Why this shape

If shield pricing were flat:

- A branch with 1% shielded supply would charge the same premium as one with 90% shielded supply, even though the second case offers far less protection (almost everyone is shielded; redemption walks the unshielded book for two seconds before hitting the shielded book).
- The unshielded book could be redeemed out faster than redemption demand actually creates, leaving everyone shielded.

The curve makes the premium expensive precisely when shielding is overcrowded, which is the right economic signal.

## What the dashboard shows

A user reading the dashboard sees their **effective APR** as:

```
effective_APR  = system_rate × (1 + branch_delta_offset)
              + (shield_premium if shielded else 0)
              − (shield_subsidy if unshielded else 0)
```

The unshielded subsidy is positive when a branch has meaningfully shielded share. So unshielded troves on a heavily-shielded branch borrow at less than the system rate — sometimes substantially less.

## Why interest accrues continuously

Liquity v1 had a one-time issuance fee plus a decaying base rate. The continuously-accruing model is closer to a standard variable-rate loan and gives the controller a smoother knob to turn. There's no fee shock at borrow time.

The downside is that ICR moves over time even if collateral price is constant — interest accrues. A trove sitting at 110% with debt growing 5% APR will hit the MCR in a few months without any external event. Borrowers should plan for this.

## How `drip` actually fires

Branches drip on three triggers:

1. **TroveManager.drip()** — called from the Aggregator's drip-all sweep, or directly by any state-changing borrower op on the branch.
2. **InterestEngine.drip()** — internal; called by TroveManager.
3. **Aggregator.dripAll()** — sweeps every non-shutdown branch. Pays a keeper reward (capped at `DRIP_MAX_REWARD = 425 RD`, scaled by elapsed time cubed up to `DRIP_INTERVAL_2 = 8 hours`).

The reward structure pulls some keeper attention without making the drip a profitable game by itself. Any user op already does the drip for free as part of its work.

## Deep dive

- [Peg & PI controller](./peg-controller.md) — where `system_rate` comes from.
- [Borrow rates (user view)](../borrowing/borrow-rates.md) — same content, less detail.
