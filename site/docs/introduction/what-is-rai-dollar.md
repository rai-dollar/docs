---
title: What is RAI Dollar?
sidebar_position: 1
---

# What is RAI Dollar?

**RAI Dollar** is a decentralized stablecoin protocol. You lock up crypto collateral — ETH, wstETH, rETH, WBTC, and other supported assets — and mint **RD**, a USD-denominated stablecoin. You can repay and withdraw your collateral at any time.

RD is not a fixed-$1 peg. It targets a moving reference value called **par**, which a controller nudges up and down to keep market price near $1 without the brittleness of a hard peg. In practice par tracks $1 closely, but during stress it drifts so the system absorbs the shock instead of breaking.

## What you can do with it

- **Borrow**: open a "trove" against your collateral, mint RD, hold or use it however you like, repay later. There is no fixed-term loan and no fixed schedule — your only obligation is to keep your collateral ratio above the branch's minimum (typically 110%).
- **Hold or trade RD**: standard ERC-20. Acquire it by borrowing, by buying on a DEX, or by being paid in it.
- **Redeem RD for collateral**: any holder can exchange RD for collateral at par, less a small fee. This is the mechanism that puts a floor under the price.
- **Earn**: deposit RD into a Stability Pool to absorb liquidations (and earn collateral + FEE rewards), stake FEE or FLX, or LP into supported pools.

## What makes the design different

- **Multi-collateral by construction.** Each supported collateral has its own "branch" — its own trove book, Stability Pool, sorted list, oracle. A top-level **Aggregator** coordinates them.
- **A floating par.** Par moves slowly under a PI controller that reads the RD/USD market price. See [How it stays stable](./how-it-stays-stable.md).
- **Optional shielding.** Borrowers can pay a small premium on their borrow rate to opt out of being at the top of the redemption queue. See [The shield](../borrowing/shield.md).
- **Cross-branch redemptions.** A single redemption tx splits across all active branches by debt weight, so no branch can hide from arbitrage. See [Redemption](../rd/redemption.md).

## Two tokens

- **RD** — the stablecoin. Minted only by the protocol when collateral is locked; burned when debt is repaid or redeemed.
- **FEE** — the protocol's value-capture token. Holders stake it to earn a share of borrow and redemption fees. See [FEE staking](../earning/fee-staking.md).

A third token, **FLX**, exists as a separate distribution; FLX stakers earn FEE on a one-year linear stream. See [FLX staking](../earning/flx-staking.md).

## Where to go next

- New to the protocol? Read [How it stays stable](./how-it-stays-stable.md) and the [FAQ](./faq.md).
- Ready to borrow? Start with [Open a trove](../borrowing/open-a-trove.md).
- Holding RD already? See [The peg](../rd/peg.md) and [Redemption](../rd/redemption.md).
- Want to dig into mechanics? Start at [Architecture](../advanced/architecture.md).
