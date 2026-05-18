---
title: Front-end operators
sidebar_position: 9
---

# Front-end operators

> 🚧 **Stub — Pass 3.** For people who want to run an RAI Dollar front end.

Will cover:

- Why front ends are a thing (decentralization of distribution, kickback economics).
- **Registering**: `StabilityPool.registerFrontEnd(kickbackRate)`. The kickback rate is **set once and permanent** — choose carefully. Must be in `[0, 1e18]`.
- How the tag flows: every SP deposit through your front end is tagged; your share is `1 − kickbackRate` of the depositor's FEE rewards.
- Accounting events (`FrontEndRegistered`, etc.) and how to monitor your own performance.
- Notes on UX: hint construction for borrow ops and redemptions, slippage tolerance, displaying par vs market price.

Cross-link: [Front-end tag (user view)](../earning/front-end-tag.md).
