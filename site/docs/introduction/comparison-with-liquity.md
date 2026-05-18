---
title: Comparison with Liquity
sidebar_position: 3
---

# Comparison with Liquity

> 🚧 **Stub — Pass 2.** For readers who already know Liquity.

Will be a short table + commentary covering what's the same and what's different:

**Same**
- Trove model, ICR/TCR, MCR floor, Stability Pool offset + redistribution liquidations, sorted-trove list.
- 110% MCR-style overcollateralization on the base collateral branch.

**Different**
- **Multi-branch**: one protocol, many collateral types, each with its own pools and sorted lists, coordinated by a top-level **Aggregator**.
- **Floating peg**: par moves under a PI controller; not a hard $1 peg.
- **Shielded troves**: opt-in protection from redemption ordering at the cost of a shield premium on the borrow rate.
- **Cross-branch redemptions**: a single redemption is routed across branches by unshielded-debt EMA weight.
- **FEE / FLX tokens** in place of LQTY, with tiered FEE staking.
- **MarketOracle** (Balancer/Uniswap TWAP/TWAL) feeding the controller.
- **Bootstrap period** during which redemptions are disabled.
