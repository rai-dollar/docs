---
title: Liquidations & Recovery Mode
sidebar_position: 5
---

# Liquidations & Recovery Mode

> 🚧 **Stub — Pass 2.**

Will cover:

- **MCR** floor per branch and what triggers a liquidation.
- **Two paths**: offset against the Stability Pool (preferred), and pro-rata redistribution to other troves on the branch (fallback).
- **Recovery Mode**: when branch TCR drops below the **CCR**, the protocol tightens rules — full liquidations of troves with ICR < TCR are permitted, new borrows must keep TCR healthy, etc.
- The **gas compensation** reserve a trove must hold and what happens to it.
- The **SCR** (shutdown collateral ratio) trigger and how shielded vs unshielded troves are treated in recovery.
- What you, the borrower, can do to avoid it (top up, repay, watch the dashboard).

Deep dive: [Liquidation paths](../advanced/liquidation-paths.md).
