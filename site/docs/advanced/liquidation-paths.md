---
title: Liquidation paths
sidebar_position: 5
---

# Liquidation paths

> 🚧 **Stub — Pass 3.**

Will cover:

- **Offset vs redistribution**: when a trove is liquidated, the protocol first offsets as much debt as possible against the branch's Stability Pool; any remainder is redistributed across remaining troves on the branch.
- **Mixed liquidations**: partial-SP, partial-redistribute, and how the protocol picks the split.
- **Recovery mode**: full liquidation of any trove with `ICR < TCR`, even above MCR; rules tighten on opens and adjustments.
- **Shielded vs unshielded** in recovery: which book is touched first.
- **Gas compensation**: the small RD + native gas reserve, paid to the liquidator.
- **Mini-dwarf** sweeps: how the protocol cleans up troves too small to be worth liquidating individually.

Reference: `Liquidations.sol`, `StabilityPool.sol`, `Rewards.sol`.

Cross-links: [Borrower view](../borrowing/liquidations.md).
