---
title: MinTrove and the debt floor
sidebar_position: 6
---

# MinTrove and the debt floor

Every trove must hold at least **2,000 RD** of debt: a `MIN_NET_DEBT` of 1,800 RD plus the 200 RD gas-compensation reserve. Below that floor the protocol won't let the trove exist.

## Why a floor exists

Two reasons, both about keeping the system cheap to run:

1. **Liquidation gas economics.** A liquidator clearing a tiny trove can spend more on gas than they earn from the gas-comp reserve and the collateral kicker. If troves can be arbitrarily small, undercollateralized dust accumulates and the protocol slowly bleeds.
2. **Redemption walk cost.** Redemption walks the sorted-trove list. Every extra trove is extra gas on every redemption. A floor caps the worst case.

The floor balances: low enough that smallholders can participate, high enough that the dust problem is bounded.

## The minimum-debt helper

If you want to open the smallest possible trove, you don't have to compute the right collateral amount yourself. The `MinTrove` helper does it for you:

```solidity
MinTrove.openMinTroveAtMCR(
    uint256 _maxCollateral,        // cap on collateral pulled
    address _upperHint,
    address _lowerHint,
    bool    _redemptionShield
)
```

`openMinTroveAtMCR` reads the current oracle price, computes the smallest collateral amount that opens a trove at exactly `MIN_NET_DEBT + gas comp = 2,000 RD` debt with `ICR = MCR`, pulls that collateral from you (up to `_maxCollateral`), opens the trove, and mints `1,800 RD` net to your wallet.

That's the absolute floor for a position on the branch. Any smaller and the call reverts.

## "Mini-dwarfs"

A **mini-dwarf** is a trove that, due to redistribution or a partial redemption, has ended up below the practical clean-up threshold. Mini-dwarfs are too small to liquidate profitably one-by-one.

The protocol sweeps them: when a redemption walks past a mini-dwarf, it folds the dust into the surplus pool and removes the trove. The borrower's collateral remainder is claimable through `BorrowerOperations.claimCollateral()`.

You generally don't need to think about mini-dwarfs unless you've held a very small trove through a series of redistributions. If you did, check `claimCollateral()` for a remainder.

## Practical implications

- **If you can't put in 2,000 RD of debt, don't open a trove.** Either size up or buy RD directly from a DEX.
- **Don't repay below the floor without closing.** The protocol will reject repayments that would leave your trove with debt below `MIN_NET_DEBT + 200 RD`. To get below that, close the trove entirely.
- **You can close from any size.** `closeTrove()` burns all debt and returns all collateral, regardless of trove size.

## Deep dive

For the exact dust thresholds and the sweep accounting, see [Liquidation paths](../advanced/liquidation-paths.md).
