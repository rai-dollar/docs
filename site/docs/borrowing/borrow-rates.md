---
title: Borrow rates
sidebar_position: 4
---

# Borrow rates

> 🚧 **Stub — Pass 2.** Borrower-facing version of the rate model.

Will cover, in user-facing language:

- The borrow rate is **not constant**. It's set by the protocol based on (a) the branch collateral rate and (b) the branch's shield share.
- The **collateral rate** moves under a controller that targets a debt-utilization goal — high utilization raises rates, low utilization lowers them.
- The **shield premium** is added on top for shielded troves and is amortized across unshielded troves.
- Embedded rate tables (drawn from the existing `collateral-rate-and-borrow-rate-reference.md` data) showing the realized APRs for representative utilization errors and base rates.
- Where to view your current effective rate live.

Deep dive: [Interest model](../advanced/interest-model.md), [Peg & PI controller](../advanced/peg-controller.md).
