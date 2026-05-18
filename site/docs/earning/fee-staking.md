---
title: FEE staking
sidebar_position: 3
---

# FEE staking

FEE is the protocol's value-capture token. Stakers earn a share of every borrow fee and every redemption fee the protocol collects, paid out in **RD** (from borrow fees) and **collateral** (from redemption fees).

Stakers commit to a lockup tier when they stake. Longer lockups earn higher multipliers.

## The three tiers

| Tier | Lockup | Reward multiplier |
|---|---|---|
| **Tier 0** | 7 days | 1.00× |
| **Tier 1** | 30 days | 1.15× |
| **Tier 2** | 90 days | 1.50× |

The multiplier scales how big your share of the fee distribution is, relative to your stake size. A Tier 2 staker with 100 FEE locked has the same claim on rewards as 150 FEE worth of Tier 0 stake.

## How rewards flow

1. A borrower pays interest. Their branch's `FeeRouter` collects the fee.
2. A redeemer pays a redemption fee. The branch's `Redemptions` contract sends the fee through the same router.
3. The branch's `FeeRouter` forwards to the singleton `GlobalFeeRouter`, which splits between FEE stakers, Stability Pool emissions, FLX stakers, and LP staking.
4. The FEE staking contract accrues per-share indices in RD and in each branch's collateral token. Your pending rewards grow.

You claim by interacting with the staking contract — every state-touching call settles pending rewards automatically. There's no batch-claim deadline; rewards accumulate until you claim them.

## Staking

There are two entry points:

**`stake(uint256 _FEEamount)`** — top up an existing position. Keeps your current tier (and current lockup end-time). Requires the lockup to still be active; you can't top up an expired position with this function.

**`stakeWithTier(uint256 _FEEamount, uint8 _tier)`** — explicit tier selection. Required when:

- You don't yet have a position.
- Your existing lockup has expired and you want to re-lock at any tier.
- You want to **switch tiers** on an existing position (you can only switch *up*, e.g. tier 0 → tier 1, not down).

In all cases the lockup expiry is extended (or set) to `now + tier_lockup`. So if you top up 30 days into a 30-day lockup, you don't lose 30 days of lockup — but you also don't get the lockup re-set to a full 30 days unless you explicitly re-lock.

## Unstaking

You can unstake any time **after your lockup has expired**. Before expiry, you can claim pending rewards but you cannot withdraw the FEE principal.

When you unstake, pending rewards (RD + collateral) are paid out automatically. Unstaking your full position closes the lockup and frees you to re-lock at any tier next time.

## What you actually receive

- **RD rewards** — from borrow interest across all branches.
- **Collateral rewards** — from redemption fees on each branch, paid in that branch's collateral token. A FEE staker receives a basket: some WETH, some wstETH, some WBTC, etc., depending on which branches saw redemption activity.

The protocol does not sell collateral on your behalf. If you don't want a basket, swap on-chain after claiming.

## When does FEE staking pay best?

- **High borrow activity** — more borrow fees flowing in.
- **Active redemption** — redemption fees are paid in collateral, and they're typically larger per-unit than borrow fees.
- **Long-tier stake** — the 1.5× multiplier on a 90-day lockup is a meaningful share boost vs. 7-day.

It pays worst during very quiet periods (no borrowing growth, no redemption pressure) and during early bootstrap (the 14 days when redemption is disabled).

## Common gotchas

- **Topping up an expired position.** `stake()` reverts if your lockup has expired — the protocol forces you to make an explicit re-lock decision via `stakeWithTier()`. This is intentional: it prevents accidental auto-renewals.
- **Switching tiers.** You can switch tiers by calling `stakeWithTier()` with the new tier on top of your existing stake. Mismatched tier on `stake()` (vs. your current tier) reverts.
- **Claiming without unstaking.** Any state-touching call (e.g. `stake(0)`) settles pending rewards. There's usually a dedicated "claim" entrypoint for convenience.

## Deep dive

- [Fees](../advanced/fees.md) — how borrow and redemption fees are split before they reach you.
