---
title: How it stays stable
sidebar_position: 2
---

# How it stays stable

The short version: **par** is a moving reference value, and the protocol uses two forces — interest rates and redemptions — to keep market price close to par.

## Two prices, not one

There are two RD prices to keep in mind:

- **Par** — the protocol's reference value. Starts at $1.00 and is moved slowly by a PI controller. Bounded between $0.85 and $1.20.
- **Market price** — what RD trades for on the open market. Measured as a time-weighted average from a curated Balancer pool (see [Oracles](../advanced/oracles.md)).

Par changes on the order of a tenth of a cent per hour at most (the protocol clamps it to a maximum delta of $0.001/hour). On a normal day par is within a few basis points of $1.00. Par moves further only under sustained price pressure.

## The controller and the baton

A PI controller watches `market_price − par` and steers the system. It operates in two modes, only one of which is active at any time:

- **RATE mode** (default). The controller adjusts the system's interest rate. Par is held still (with a slow leak toward $1.00).
- **PAR mode**. When the price deviation is large enough for long enough, the controller hands the "baton" to par: it stops moving rate and starts moving par. Rate leaks back to its bias (2% APR) while in PAR mode.

In short: **rate is the first response, par is the second**. Most of the time the controller is just adjusting borrow and redemption incentives to bring the price back; only sustained pressure causes par itself to drift.

## What that means at the user level

- **RD trading above $1.** Holding RD is more attractive than holding USD, so demand is high. The controller lowers the interest rate (cheaper to borrow → more RD supply) and the redemption fee floor. If the imbalance persists, par drifts up — making "above $1" look closer to par, and signalling holders that supply will keep growing until the imbalance closes.
- **RD trading below $1.** Holding RD is less attractive. The controller raises the interest rate (more expensive to be short RD → debt holders want to close → buying pressure on RD) and the redemption fee falls toward its floor. If the imbalance persists, par drifts down — making "below $1" look like par to redeemers, who can profit by buying cheap RD and redeeming it for full-par collateral.

## Redemption is the price floor

Anyone holding RD can exchange it for collateral at par, paying a small fee. So whenever RD trades below par on the open market, an arbitrageur can buy RD cheap, redeem at par, and pocket the spread — which pushes RD back up. This is why redemption is a floor, not a ceiling: the protocol guarantees the **lower** side of par, not the upper. See [Redemption](../rd/redemption.md).

## The Stability Pool is the safety net

Independent of the controller, every branch has a Stability Pool: RD that depositors have committed to absorb undercollateralized debt. When a trove is liquidated, the Stability Pool burns RD equal to the debt and receives the collateral (usually at a discount to oracle price). Depositors get the collateral upside and FEE emissions in return for taking on the tail risk. See [Stability Pool](../earning/stability-pool.md).

If a Stability Pool is empty, liquidations fall back to redistributing the bad trove across remaining troves on the same branch — same way Liquity handles it. See [Liquidation paths](../advanced/liquidation-paths.md).

## Where to dig deeper

- The math of the controller: [Peg & PI controller](../advanced/peg-controller.md).
- How redemption is actually routed: [Redemption mechanism](../advanced/redemption-mechanism.md).
- How oracles feed the controller: [Oracles](../advanced/oracles.md).
