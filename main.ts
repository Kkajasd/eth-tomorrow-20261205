// ETH Tomorrow: Sharpest Price Call Wins $3
// Entry for make.fun bounty u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
// One short ETH forecast for the next day: a price call, a thesis, and a
// checkable invalidation level. The judge ranks the sharpness of the
// argument, not whether the call happens to land closest.
// Written 2026-12-05 ~23:20 WIB, with ETH at ~$1,294 after a -17% day
// (CoinGecko, 2026-12-05 16:18 UTC). Node 22+, stdlib only, no network,
// deterministic: the same entry text is written on every run.

const ENTRY =
  "ETH: lower \u2014 $1,200\u2013$1,240 by tomorrow's close. " +
  "Today's \u221217% flush was a liquidation cascade, not a one-off wick: " +
  "perp funding flipped deeply negative while spot ETF flows stayed net " +
  "sellers, so the dip-buyers who normally catch a \u221210% day never showed up. " +
  "With no real bid until the $1,200 round-number cluster, where spot volume " +
  "last stacked up, sellers keep pressing into every bounce. " +
  "Rallies stall at $1,380, the level that just broke and now caps. " +
  "Wrong if ETH closes the day above $1,380: that would mean real spot " +
  "demand is back and the cascade is over.";

import { mkdirSync, writeFileSync } from "node:fs";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600) {
  throw new Error(`entry is ${chars} characters, must be 1-600`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
