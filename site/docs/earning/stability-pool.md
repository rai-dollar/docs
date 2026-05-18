---
title: Stability Pool
sidebar_position: 1
---

# Stability Pool

> 🚧 **Stub — Pass 2.**

Will cover, for a depositor:

- One Stability Pool per branch. You deposit RD; the pool absorbs liquidated debt in exchange for the liquidated collateral.
- **What you earn**: a slice of liquidated collateral (typically at a discount to oracle price) plus FEE emissions (`SpIssuance` curve).
- **What you risk**: your RD balance is reduced by absorbed debt; in normal markets gains outweigh losses, but extreme price drops can mean a net loss.
- **Front-end tag and kickback**: depositing through a registered front end routes a fraction of your FEE rewards to that front end. The front end picks the kickback rate when it registers.
- Withdrawing deposits and gains.

See also: [Front-end tag](./front-end-tag.md), [Liquidations](../borrowing/liquidations.md).
