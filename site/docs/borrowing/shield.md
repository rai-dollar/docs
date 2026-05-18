---
title: The shield
sidebar_position: 3
---

# The shield

> 🚧 **Stub — Pass 2.**

The shield is RAI Dollar's optional redemption-protection layer. Will cover:

- **What it does**: shielded troves are redeemed against only after the unshielded book is exhausted.
- **What it costs**: a shield premium added to the borrow rate. The premium grows with how much of the branch is shielded — heavily-shielded branches charge more per unit of shield protection.
- **When to choose it**: holders who want minimum-touch positions and are willing to pay for that; large positions that don't want to be at the top of the redemption queue.
- **Toggling**: `shieldTrove` / `unshieldTrove`, cooldowns, and how the migration moves collateral between the two `ActivePool`s.
- **Recovery-mode interactions** and the "mini-dwarf" sweep edge case.

Deep dive: [Interest model — shield pricing](../advanced/interest-model.md).
