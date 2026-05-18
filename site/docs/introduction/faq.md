---
title: FAQ
sidebar_position: 4
---

# FAQ

#### Is RD pegged to $1?

Not hard-pegged. RD targets a moving reference value called **par**. Par starts at $1.00, is bounded between $0.85 and $1.20, and moves at most $0.001 per hour. In normal conditions par stays within a few basis points of $1.00; under sustained pressure it drifts so the system can absorb the shock. See [How it stays stable](./how-it-stays-stable.md).

#### Why does par drift instead of being fixed?

A fixed peg has to absorb every shock either with reserves or by breaking. A floating peg can transfer pressure into a slow par drift, which incentivizes borrowers and redeemers to close the imbalance themselves. Liquity v1 already does a soft version of this — RAI Dollar makes it explicit and continuous.

#### What collateral can I borrow against?

RAI Dollar is multi-collateral. Initial branches typically include **WETH**, **wstETH**, **rETH**, and **WBTC**. The current list and per-branch parameters live on [Deployed addresses](../reference/addresses.md).

#### Can I lose my collateral to redemption?

If your trove is unshielded and has one of the lowest collateral ratios in your branch, yes — redeemers can claim part of your collateral in exchange for repaying part of your debt at par. You're not losing dollar value (you get debt cancelled equal in value to the collateral taken), but you do end up with less collateral and less debt. If you don't want that exposure, shield your trove. See [The shield](../borrowing/shield.md).

#### What does shielding actually do?

Shielded troves are redeemed against only after the entire unshielded book on the branch is exhausted (and during shutdown, after special discount paths). In exchange, shielded troves pay a higher borrow rate — the shield premium — which subsidizes the unshielded book. See [The shield](../borrowing/shield.md) and the [Interest model](../advanced/interest-model.md).

#### What's the minimum trove size?

`MIN_NET_DEBT = 1,800 RD`. On top of that the protocol reserves another `200 RD` as gas compensation for the eventual liquidator. So the minimum total debt of an open trove is 2,000 RD. The MinTrove helper opens at exactly that boundary. See [MinTrove and the debt floor](../borrowing/mintrove.md).

#### What happens during the bootstrap period?

For 14 days after deployment, **redemptions are disabled**. Borrowing, repaying, depositing into the Stability Pool, and liquidations all work normally. The bootstrap window lets the controller, the oracle, and the depositor base settle before redemption pressure starts.

#### Where do protocol fees go?

The borrow rate and the redemption fee are routed through a per-branch `FeeRouter` and the singleton `GlobalFeeRouter` to FEE stakers, the Stability Pool incentive stream, and the FLX/LP staking distributions. See [Fees](../advanced/fees.md).

#### What happens if a branch is shut down?

The branch stops issuing new debt and stops accruing Stability Pool emissions. Redemptions and liquidations still work, on a special pricing schedule that discounts collateral over time to clear the branch. Other branches keep running normally. See [Shutdown machinery](../advanced/shutdown.md).

#### What if the whole system shuts down?

System-wide shutdown is the simultaneous shutdown of all branches. All collateral can still be redeemed at the shutdown pricing schedule. There is no admin path that can confiscate or freeze user assets.

#### Is the protocol upgradeable?

No. The core contracts (Aggregator, branches, RateParControl, RDToken, FEEToken) are immutable. Some routing/parameter contracts are owner-controlled within hard bounds defined by the immutable contracts. See [Risks](../advanced/risks.md) for the full governance surface.

#### Where do I report a bug?

Through the bug bounty program. See [Audits & security](../reference/audits.md).
