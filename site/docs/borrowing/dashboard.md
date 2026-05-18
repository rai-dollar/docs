---
title: Reading the dashboard
sidebar_position: 7
---

# Reading the dashboard

Every front end shows roughly the same numbers. Here's what each one means and what you should do when it moves.

## Prices

- **Market price (RD/USD)** — what RD is actually trading at, drawn from the protocol's TWAP feed. Lags spot by a few minutes; that's by design (see [Oracles](../advanced/oracles.md)).
- **Par** — the protocol's reference value for RD. Moves slowly under the controller's PI loop; bounded $0.85–$1.20.

If market < par, an arbitrageur could buy RD and redeem at par for profit. If market > par, holding RD is more attractive than $1 of USD. The controller is responding to both.

## Your trove

- **Collateral** — units of the branch's collateral token in your trove.
- **Debt** — RD you owe. Includes principal, accrued interest, and the 200 RD gas-comp reserve.
- **ICR** — `collateral_value / debt`. Must stay above branch MCR (typically 110%) to avoid liquidation.
- **Shield status** — base or shielded. Affects your borrow rate and your redemption exposure.
- **Sorted-list position** — if base, this is your distance from being redeemed against. The lowest-ICR base trove is at the front. If you're near the front, expect to be partially redeemed against if RD trades below par.

## Branch state

- **Branch TCR** — total collateral ratio across all troves on this branch.
  - Above CCR (typically 150%): normal operation.
  - Below CCR: **recovery mode**. New opens must clear CCR; existing troves can only adjust toward better TCR.
  - Below SCR (typically 110%): branch can be shut down.
- **Branch debt** — current outstanding RD on this branch.
- **Branch debt EMA / target** — the 72-hour-half-life moving average vs. the target. Drives the branch's utilization-error offset (see [Borrow rates](./borrow-rates.md)).
- **Branch issuance quota** — how much more RD can be borrowed on this branch right now.

## Rates

- **System rate** — the singleton controller's current per-second rate (typically displayed as an APR). System-wide; same for every branch's base component.
- **Branch utilization offset** — additive to the system rate. Higher when the branch is hot.
- **Shield premium** — additive on top, only for shielded troves. Depends on the branch's shielded share.
- **Your effective APR** — what your trove is actually paying. Combined of the three above.

If the rate spikes, two things may be happening: the controller is responding to RD below par (system rate up), or your branch is approaching its issuance target (branch offset up). Either way, expect a different cost than yesterday's average.

## Redemption

- **Redemption rate (per branch)** — the fee floor for redeeming on this branch. Range: 0.5% to 2.5%.
- **Redemption quota** — how much RD can be redeemed system-wide right now (bucket refills with time). If quota is near zero, redemption pressure is high.
- **Time since last redemption** — useful proxy for "is anyone redeeming?".

## Stability Pool

- **Pool size (RD)** — how much depositor RD is available to absorb liquidations on this branch.
- **Your deposit + pending gains** — your RD share, plus any unclaimed collateral gain and FEE reward.

If pool size is small relative to outstanding debt, more of any liquidation will hit redistribution (every trove on the branch gets a slice). That can move your ICR even if you do nothing.

## Bootstrap state

- **Bootstrap end time** — for 14 days after deployment, redemption is disabled. Borrowing, repaying, depositing, and liquidations all work normally. Once the timer expires, redemption becomes available.

## What to act on

| If you see… | Consider… |
|---|---|
| Your ICR within 5–10% of MCR | Top up collateral, or repay debt |
| Branch TCR near CCR | Recovery mode is one bad print away. Don't add risk; consider repaying |
| Your trove near front of sorted list and RD below par | You'll likely be partially redeemed against. Shield, top up, or accept it |
| Effective APR climbing past your comfort zone | Repay some debt, or close and reopen later |
| Shield premium near its cap | Branch is over-shielded; consider unshielding if you can tolerate it |

## Where the numbers come from

The dashboard reads from the on-chain protocol state — `Aggregator`, `RateParControl`, `MarketOracle`, and each branch's `TroveManager` / `PriceFeed` / `InterestEngine`. If you want the raw values yourself, those contracts have public getters. Addresses are on [Deployed addresses](../reference/addresses.md).
