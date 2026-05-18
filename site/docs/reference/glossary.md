---
title: Glossary
sidebar_position: 2
---

# Glossary

> 🚧 **Stub — Pass 3.** Initial entry list; expand as pages get drafted.

Terms to define (alphabetized in the final version):

- **Aggregator** — the singleton that coordinates cross-branch drips, redemptions, quotas, and debt EMAs.
- **Base trove / unshielded trove** — a trove that is exposed to redemption.
- **Bootstrap period** — the 14-day window after deployment during which redemptions are disabled.
- **Branch** — a per-collateral instance of the trove/pool stack (e.g., the WETH branch).
- **CCR** — critical collateral ratio; triggers recovery mode when branch TCR drops below it.
- **Debt-utilization EMA** — exponential moving average of branch debt used as a controller input and as redemption-basket weighting.
- **Drip** — the periodic accrual of interest and routing of fees.
- **FEE** — the protocol's value-capture token, paid to stakers from fees.
- **FLX** — secondary token (role TBD on this page).
- **ICR** — individual collateral ratio (one trove).
- **MarketOracle** — the Balancer/Uniswap-style TWAP feed of RD market price into the controller.
- **MCR** — minimum collateral ratio. A trove with ICR below MCR is liquidatable.
- **MinTrove** — helper for opening a trove exactly at the debt floor.
- **Mini-dwarf** — a trove below the dust threshold that gets swept rather than walked.
- **Par** — the protocol-defined reference price of RD, slowly moved by the PI controller.
- **PI controller** — proportional-integral controller in `Control.sol`, instantiated by `RateParControl`.
- **RD** — the protocol's USD-denominated stablecoin.
- **Redemption** — exchanging RD for collateral at par, minus a fee.
- **SCR** — shutdown collateral ratio; triggers shutdown machinery when TCR drops below it.
- **Shield** — opt-in redemption protection; shielded troves pay a premium and are redeemed last.
- **Stability Pool** — per-branch RD pool that absorbs liquidations.
- **TCR** — total collateral ratio (one branch).
