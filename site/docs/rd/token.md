---
title: The RD token
sidebar_position: 1
---

# The RD token

**RD** is the protocol's stablecoin. Standard ERC-20, 18 decimals, no admin keys.

## How RD is created and destroyed

Only the protocol can mint or burn RD. There is no admin mint, no upgrade key, no governance vote that can issue RD outside the protocol's rules:

- **Mint**: when a borrower opens a trove or borrows more from an existing trove, the branch's `BorrowerOperations` mints RD to that borrower. The protocol also mints `200 RD` to the gas-compensation pool when each trove is opened.
- **Burn**: when a borrower repays or closes their trove, RD is burned. When a redemption clears trove debt, RD is burned. When liquidations are offset against a Stability Pool, RD is burned from the pool.

Total RD supply is exactly equal to total outstanding trove debt across all branches (plus the small gas-compensation float). Every RD in circulation is backed by overcollateralized debt — typically at ≥110% of its value.

## Transfer rules

RD is transferable like any ERC-20, with three guarded recipients to prevent accidents:

- You can't transfer to the zero address.
- You can't transfer to the RD contract itself.
- You can't transfer directly to any branch's `StabilityPool`, `TroveManager`, or `BorrowerOperations`. Those contracts have explicit entry points (`provideToSP`, `repayRD`, etc.) that handle their own accounting.

Everything else works: wallet-to-wallet, wallet-to-DEX, wallet-to-arbitrary-contract.

## How to acquire RD

Three ways:

1. **Mint by borrowing.** Open a trove against collateral and mint RD against it. You're paying borrow interest on the debt; the RD is yours to use. See [Open a trove](../borrowing/open-a-trove.md).
2. **Buy on a DEX.** RD trades on the Balancer pool that the `MarketOracle` uses for the controller's price feed, and likely on other AMMs. Spot price moves with supply and demand and isn't guaranteed to equal par — that's the whole point of the controller.
3. **Be paid in it.** Same as any other ERC-20.

## What's RD worth?

Soft answer: roughly $1, but not exactly $1. RD targets **par**, a moving reference value bounded $0.85–$1.20. In normal conditions, par stays within a few basis points of $1.00 and market RD trades within a few more basis points of par. In stress, both can drift further. See [The peg](./peg.md) for the full picture.

Hard floor: redemption. Any holder can exchange RD for collateral at par (minus a small fee). If RD trades far below par on the open market, that's an arbitrage opportunity, and the trade closes the gap. See [Redemption](./redemption.md).

## Contract addresses

The RD token is a singleton deployed once per network. See [Deployed addresses](../reference/addresses.md) for the address on each network.

## What RD is not

- **Not USDC-style.** No issuer, no off-chain reserves, no whitelist, no blacklist.
- **Not algorithmic-only.** Every RD is backed by collateral locked in a trove. There's no "expand supply at will" lever.
- **Not yield-bearing by holding.** Holding RD is like holding a stablecoin — value comes from price stability, not from accrued yield. You earn yield by depositing into a Stability Pool, providing liquidity, or lending RD externally.
- **Not subject to a bootstrap blocklist.** Transfers work from day one. What's *disabled* for the 14-day bootstrap window is **redemption** — borrowing and repayment are unaffected.

## Next

- [The peg](./peg.md) — what par is, and how to think about RD's value.
- [Redemption](./redemption.md) — how RD becomes collateral at par.
