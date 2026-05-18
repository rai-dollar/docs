---
title: Front-end tag
sidebar_position: 2
---

# Front-end tag

When you deposit RD into a Stability Pool, you can pass a "front-end tag" — the address of a registered front end. That tag determines how much of your **FEE rewards** you keep vs. how much goes to the front end. RD deposits and collateral gains are unaffected.

This page is the user view. If you're building a front end, see [Front-end operators](../advanced/frontend-operators.md).

## The kickback rate

Each registered front end picks a **kickback rate** between `0` and `1.0`, **permanently**, when it registers. The kickback rate is the fraction of FEE rewards that flows through to the depositor:

- `kickbackRate = 1.0` — the depositor keeps **100%** of the FEE. The front end takes nothing.
- `kickbackRate = 0.99` — the depositor keeps **99%**. The front end keeps the remaining **1%**.
- `kickbackRate = 0.5` — split is **50/50**.
- `kickbackRate = 0.0` — the depositor gets **no FEE**. The front end keeps it all.

If you deposit with no tag (`_frontEndTag = address(0)`), the protocol treats it as `kickbackRate = 1.0` — you keep everything.

A front end **cannot change** its kickback rate after registering. If you see a front end advertise a kickback rate, that rate is locked.

## How the split is applied

The split applies only to **FEE rewards**. It does not apply to:

- Your RD principal (your deposit balance is yours).
- Your collateral gains from absorbed liquidations (yours, in full).

The split happens at the moment your FEE reward accrues — there's no extra claim step, and your front end can't intercept the flow other than by what its kickback rate already encodes.

## Practical examples

You deposit 10,000 RD into a Stability Pool through:

- **A 99% kickback front end** → over a year, you might accrue (say) 100 FEE in raw rewards. You'd receive **99 FEE**, the front end **1 FEE**.
- **A direct deposit** (no tag) → you receive all 100 FEE.
- **A 50% kickback front end** → 50/50 split. You'd receive 50 FEE.

In all three cases your RD balance, your collateral gain, and your liquidation exposure are identical.

## Why use a tagged front end at all?

Some front ends provide UX, position management, hint computation, dashboards, gas batching, or integrations that justify their kickback. Others have their own RD treasuries or risk insurance offerings funded by their kickback share. It's a market.

Pure on-chain users who want the maximum FEE earn rate can deposit untagged (`address(0)`) and capture 100% of their FEE rewards directly. They give up whatever UX the front end provided.

## Checking and changing your tag

Your tag is recorded once at first deposit. It does **not** change on subsequent deposits to the same pool. To switch tags:

1. Withdraw your full position (`withdrawFromSP(amount ≥ balance)`).
2. Redeposit (`provideToSP(amount, newTag)`).

This pays out and resets your FEE reward state. You also resume accruing collateral gains and FEE under the new tag from that moment on.

## Front-end registration (just for reference)

A front end registers itself by calling:

```solidity
StabilityPool.registerFrontEnd(uint256 _kickbackRate)
```

with `_kickbackRate` in the range `[0, 1e18]` (where `1e18` represents `1.0`). The rate is permanent. The protocol emits `FrontEndRegistered(_frontEnd, _kickbackRate)` so anyone can audit.

## Cross-branch?

Front-end tags are **per Stability Pool** (per branch). A front end that registered on the WETH branch is not automatically registered on the wstETH branch. If you're running a front end, you'll typically register on every branch where you take deposits.

For users: the kickback rate that applies to your deposit is the one set on the **pool you're depositing into**. The same front end might (in principle) have a different kickback on each pool, though most operators pick one rate and reuse it.

## Deep dive

- [Stability Pool](./stability-pool.md) — what you're actually depositing into.
- [Front-end operators](../advanced/frontend-operators.md) — the operator-side guide.
