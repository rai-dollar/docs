---
title: The peg
sidebar_position: 2
---

# The peg

RD is **not** hard-pegged to $1. It targets **par**, a moving reference value that the protocol nudges to keep RD's market price stable without the brittleness of a fixed peg.

If you've used DAI or USDC, set this expectation aside for a moment. RD is closer in spirit to a managed float currency: most days it trades within a couple of basis points of $1, but the protocol explicitly allows par itself to drift when needed.

## Why floating

A fixed peg has to absorb every shock either with reserves (USDC's bank-deposit backing) or by breaking. RAI Dollar doesn't have a corporate reserve, and the design choice was to **prefer slow drift over breakage**. When demand for RD is unusually high or low for a sustained period, par moves a fraction of a cent, which incentivizes arbitrageurs and borrowers to close the imbalance. The system bends; it doesn't snap.

## What you'll actually see

- **Most of the time**: market price within a few basis points of $1.00, par exactly $1.00 or very close.
- **Mild stress** (a day or two of buying/selling pressure): market price drifts maybe 50 bps from $1. Par holds.
- **Sustained stress** (a week of one-sided pressure): the controller hands the baton to par, par drifts. Maximum delta is **$0.001/hour**.

Par is also bounded: **$0.85 minimum, $1.20 maximum**. The protocol cannot push par outside that band even if the controller's math wants to.

## How the controller works (the user view)

There are two "modes". Only one is active at a time:

- **RATE mode** (default). The PI controller adjusts the system interest rate to push the price back. Par stays roughly fixed (with a slow leak toward $1.00 over a ~7-day time constant).
- **PAR mode**. After sustained deviation (24h above the larger deadband at deviations exceeding ~1%), the controller switches to PAR mode. The interest rate stops moving (and leaks back to its 2% bias). Par itself moves.

The "baton" switch is gated by dwell timers — **24h to enter** PAR mode, **12h to exit** — to prevent thrashing between modes from price noise.

The deadbands matter for a user reading the dashboard:

- Below **0.3%** deviation from par: the controller does essentially nothing.
- Between **0.3%** and **0.8%**: rate moves, par doesn't.
- Above **1%** sustained: par mode is on the table.

## What this means as an RD holder

- **Don't expect a hard $1 print every block.** RD will trade slightly above or below par almost always. That's normal and not a sign of distress.
- **The lower side of par has a floor.** Redemption converts RD into collateral at par minus a small fee. If RD trades far below par, arbitrageurs buy cheap RD and redeem at par — that puts a floor under the price, typically near `par × (1 − redemption_fee)`. See [Redemption](./redemption.md).
- **The upper side of par is uncapped.** There's no built-in arbitrage to short RD above par. The mechanism for closing an "above par" imbalance is **the borrow rate falling, attracting new borrowers to mint and sell RD**. That works, but it's slower than the lower-side redemption arbitrage.
- **Par drift is gradual.** $0.001/hour is `~$0.024/day` worst case. Anything that looks like a sudden 1% jump in par is not normal — it's likely a UI bug or you're reading stale data.

## What this does *not* mean

- RD is not "the protocol prints money when it wants to". Every RD in existence corresponds to overcollateralized trove debt.
- Par is not a governance vote. The controller is fully autonomous; no human can set par.
- Par is not the price you pay for RD. Market price is. Par just tells the system what to aim at.

## When par diverges from $1

Read it as: "the controller decided the system needs to settle at a slightly different reference value to balance supply and demand." Specifically:

- **Par above $1**: there's been sustained "RD is too cheap" pressure (high demand, low supply). Moving par up makes the existing supply look more attractive without requiring rates to keep climbing.
- **Par below $1**: there's been sustained "RD is too expensive to be short" pressure (lots of RD floating, not enough redemption demand). Moving par down makes redemption more attractive.

Neither is a crisis. Both are within the controller's normal operating envelope.

## Deep dive

- [Peg & PI controller](../advanced/peg-controller.md) — the controller mechanics, deadbands, dwell timers, leak rates.
- [Oracles](../advanced/oracles.md) — how the controller actually measures market price.
