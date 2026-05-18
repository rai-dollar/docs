---
title: Comparison with Liquity
sidebar_position: 3
---

# Comparison with Liquity

RAI Dollar started as a Liquity v1 fork. If you already know Liquity, this page is the fastest way to onboard. If you don't, skip to [How it stays stable](./how-it-stays-stable.md) instead — you don't need Liquity knowledge to use RD.

## What's the same

- **The trove model.** You open a trove with collateral, mint stablecoin debt against it, repay later. ICR, TCR, MCR, CCR all still mean what they meant in Liquity.
- **The Stability Pool.** Each branch has one. Depositors absorb liquidations and receive collateral plus protocol-token rewards.
- **Liquidation paths.** Offset against the Stability Pool first; redistribute to remaining troves on the same branch if the Pool can't cover.
- **Sorted-trove list.** Ordered by NICR, used by both liquidations and redemptions. RAI keeps a sorted-list-of-troves per branch (actually two per branch — one unshielded, one shielded).
- **Gas compensation.** Each trove reserves 200 RD as a gas-compensation deposit that goes to the liquidator. Constant `RD_GAS_COMPENSATION = 200e18`.
- **Hint helpers.** Position-changing operations take `upperHint`/`lowerHint` to insert into the sorted list cheaply.

## What's different

| | Liquity v1 | RAI Dollar |
|---|---|---|
| Collateral | ETH only | **Multi-branch** — WETH, wstETH, rETH, WBTC, and others, each with its own pools |
| Peg | Hard $1 (soft band ~$1.00–$1.10) | **Floating par**, moved by a PI controller, bounded $0.85–$1.20 |
| Borrow rate | One-time issuance fee + decaying baseRate | **Continuously accruing** rate per branch, set by the controller and a per-branch utilization-error offset |
| Redemption | Direct, per-collateral, decaying baseRate | **Cross-branch basket** weighted by unshielded-debt EMAs; per-branch redemption fee floor |
| Redemption protection | None — your trove gets hit if its ICR is low | **Shield**: opt-in protection at the cost of a borrow-rate premium |
| Governance token | LQTY | **FEE** (staking with three lockup tiers: 7d/30d/90d, 1.0x/1.15x/1.5x reward multipliers) |
| Secondary token | — | **FLX**, separate distribution; FLX stakers earn FEE on a 1-year linear stream |
| Stability deposits | One pool, ETH gains | One pool **per branch**, branch-collateral gains |
| Bootstrap | None | **14-day bootstrap period** — redemptions are disabled until the system has time to settle |
| Recovery mode | TCR < 150% | Same model, but TCR/CCR/SCR are **per-branch** parameters, not global constants |
| Oracle | Chainlink (with fallback) | `PriceFeed` per branch (Chainlink + Redstone composite for derivatives), plus a separate `MarketOracle` (Balancer/Uniswap TWAP) that feeds the controller |

## What's removed

- The one-time issuance fee model from Liquity v1. RAI Dollar charges borrow interest continuously instead.
- The LUSD ↔ ETH redemption flow is replaced by a cross-branch redemption coordinated by the top-level **Aggregator**. The user-visible call is `Aggregator.redeemCollateral(...)`.

## What's added

- **Aggregator** — singleton above all branches; routes redemptions, runs drips, enforces issuance quotas, tracks per-branch debt EMAs.
- **RateParControl** — singleton PI controller. Has two modes ("RATE" and "PAR") and switches between them with dwell timers to prevent oscillation.
- **MarketOracle** — singleton TWAP feed of RD/USD market price, built as a Balancer pool hook.
- **InterestEngine** — per-branch contract that accrues continuous interest and computes the shield premium curve.
- **MinTrove** — helper for opening a trove right at the minimum-debt boundary.
- **The shielded book** — every branch has two `ActivePool`s and two `SortedTroves` lists. Shielded troves live in the second book and are redeemed only after the unshielded book is exhausted.

If you're auditing or integrating, start at [Architecture](../advanced/architecture.md) for the full contract topology.
