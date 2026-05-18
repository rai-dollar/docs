---
title: Borrow rates
sidebar_position: 4
---

# Borrow rates

Your borrow rate is **not fixed**. It accrues continuously and changes over time based on what the protocol's controller is doing and how stressed your branch is.

## The three components

Your effective APR is built from three things:

1. **The system rate.** A single per-second rate set by the singleton `RateParControl` PI controller. Same number system-wide. Bias is **2.0% APR**, bounded between **0.1%** and **30%**.
2. **The branch utilization-error offset.** Each branch adds a per-branch offset that depends on how full it is relative to its issuance target. A near-empty branch pays close to the system rate; a near-full branch pays substantially more. The offset is updated continuously by the Aggregator using a 72-hour-half-life EMA of branch debt.
3. **The shield premium.** If you opened shielded, an extra rate component on top. Depends on the branch's shielded share — see [The shield](./shield.md).

Putting it together:

```
your_APR  ≈  system_rate
          +  branch_utilization_offset
          +  (shield_premium  if shielded else 0)
```

## How the system rate moves

The system rate is the controller's primary tool for nudging RD's market price toward par:

- **RD trading above par** → controller lowers the system rate → cheaper to borrow → more RD supply → price falls back toward par.
- **RD trading below par** → controller raises the system rate → expensive to be short RD, attractive to repay → less RD supply → price rises back toward par.

Maximum rate slew is about **0.25%/hour** at the 2% bias (about 6%/day at the bias point). The controller has a small deadband around par and won't react to noise within it. See [Peg & PI controller](../advanced/peg-controller.md) for the controller mechanics.

## How the branch offset moves

Each branch has an issuance target (its "debt EMA target"). When real branch debt is far above target, utilization error is positive and the controller adds a positive offset to that branch's rate — making it more expensive to borrow on a hot branch. When real branch debt is below target, the offset goes back to zero (it doesn't go negative).

Update cadence: drips run every **2 hours** (with a window up to 8 hours), so the offset adjusts smoothly rather than instantly.

## Rate tables

These are realized borrower APRs for various combinations of base rate (the system rate) and **debt utilization error** (how far the branch is from its issuance target). They assume the controller has been running long enough to reach steady state.

The full tables — for many base rates, time-elapsed-since-last-controller-update settings, and shielded-vs-unshielded — live in the protocol repo at [`docs/collateral-rate-and-borrow-rate-reference.md`](https://github.com/rai-dollar/core2/blob/redemption_refactor/docs/collateral-rate-and-borrow-rate-reference.md). A representative slice at the 2% base rate, 6-hour update window:

| Util. error | Unshielded APR |
|---|---|
| ≤ 0% | 0.25%–2.00% |
| +5%  | ~2.43% |
| +10% | ~2.86% |
| +20% | ~3.73% |
| +30% | ~4.60% |
| +50% | ~6.37% |
| +100% | ~10.94% |

Shielded APRs are higher by the shield premium, which depends on the branch's shielded share.

## What you should do

- **Check the live rate** before opening or borrowing more. The dashboard shows the realized rate for your branch and shield status.
- **Watch the trend, not the instantaneous value.** The rate moves slowly; what matters for your borrowing cost is the average over the time your trove will be open.
- **Borrow well below the cap.** Branches don't run at 100% utilization for long — when they get hot, the rate climbs into double digits. Leaving headroom is also leaving rate headroom.

## Deep dives

- [Peg & PI controller](../advanced/peg-controller.md) — how the controller decides what the system rate should be.
- [Interest model](../advanced/interest-model.md) — the exact formulas, including the shield premium curve.
