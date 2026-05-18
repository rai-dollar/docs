---
title: The shield
sidebar_position: 3
---

# The shield

The shield is opt-in **redemption protection**. A shielded trove sits in a separate sorted list and is only touched by redemption after the branch's unshielded book is exhausted. You pay a higher borrow rate in return.

## Why it exists

In Liquity v1, the only way to avoid being redeemed against was to keep your ICR high enough to be far from the front of the list. That works, but it ties up extra collateral and doesn't protect you against a slow drift up the queue as others get redeemed.

The shield makes redemption protection an **explicit, priced choice**. If you'd rather pay a small premium than think about queue position, shield. If you want the cheapest possible borrow and you're comfortable being at risk of redemption when RD trades below par, stay base.

## What it does

When you redeem, the protocol walks the **unshielded** sorted-trove list in ascending ICR order. It only walks the shielded list after the unshielded list is empty (and in shutdown mode, with a separate pricing curve — see [Shutdown redemption](../rd/shutdown-redemption.md)).

So in practice:

- **Normal mode**: shielded troves are effectively never redeemed. You'd need the entire unshielded book of the branch to be empty first.
- **Shutdown mode**: shielded troves can be redeemed, on the shutdown discount schedule.

## What it costs

The shield premium is a per-second rate added to the branch's base interest rate, charged only on shielded troves. The premium depends on **how much of the branch is shielded**:

- If almost nothing is shielded, protection is nearly free.
- As the shielded share of the branch grows, the premium rises — at the high end it can take the implied "unshielded" rate down to roughly **−50% APR** before the curve flattens.

Mechanically: shielded troves pay more than base, and a portion of what they pay is credited back to the unshielded book as negative interest. The shielded book subsidizes the unshielded one.

The full formula and constants are in [Interest model](../advanced/interest-model.md). The user-side takeaway: **the more crowded the shield is, the more it costs to shield**. You can see the live premium on the dashboard.

## Toggling

You can change your shield status at any time:

- `BorrowerOperations.shieldTrove(upperHint, lowerHint)` — move into the shielded book.
- `BorrowerOperations.unShieldTrove(upperHint, lowerHint)` — move back to the base book.
- Or `adjustTrove(..., _toggleShield: true, ...)` — flip in the same tx as a collateral/debt change.

Internally the protocol moves your trove's collateral from one `ActivePool` to the other and updates the sorted-list memberships. From your perspective it's one position; nothing changes about ICR, debt, or interest accrued.

## When to shield

A few rules of thumb:

- **Shield** if you want a hands-off position and don't want to monitor queue depth.
- **Shield** if you're holding RD against the trove (the shield premium is small relative to the alternative of getting partially redeemed against and rebalancing).
- **Stay base** if you're running an active borrowing strategy where being at the front of the queue isn't a problem (you'd close before redemption catches you).
- **Stay base** if you want the cheapest rate the protocol offers and you understand redemption isn't a loss — it's a forced partial close at par.

## What redemption actually does to you

Important: getting redeemed against is **not the same as being liquidated**. Liquidation closes your trove and you lose the gas-comp reserve. Redemption is a forced **partial close at par**:

- The redeemer hands the protocol some RD.
- The protocol burns that RD against your trove's debt at par.
- The protocol sends the redeemer collateral worth that RD (at the oracle price), minus the redemption fee.
- Your trove ends up with **less debt and less collateral**, in proportions that keep your ICR roughly the same.

You lose some collateral exposure (the protocol picked the moment, not you), but you're not unwound. Many users are fine with that; some aren't. The shield exists for the second group.

## Notes

- Shield status survives adjustments. Only an explicit toggle changes it.
- A trove migrating between pools doesn't reset interest accrual, NICR ordering, or any other state.
- During the bootstrap period (14 days post-deploy) redemption is disabled regardless, so shield is irrelevant. Open whichever you want.

Deep dive: [Interest model — shield pricing](../advanced/interest-model.md). User view of redemption itself: [Redemption](../rd/redemption.md).
