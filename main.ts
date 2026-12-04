// Sell a Comb to a Bald Man in One Line — make.fun bounty
// u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// The entry is one sales line, at most 199 characters, written to
// /output/entry.txt. The line is a constant, so two runs of this program
// produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch, played dead straight: a real offer (a $3 comb, guaranteed
// for life) whose reason to buy is the mismatch itself — with no hair to
// fight, the comb can never wear out — and the laugh lands in the last
// four words.
const LINE =
  "This $3 comb won't find a single hair on your head — which is exactly why it's the only comb you'll never wear out. Guaranteed for life, or your hair back.";

// Self-check the gate before writing: the scorer accepts UTF-8 text of
// 1 to 199 characters, not only white space, on a single line. Fail loudly
// instead of writing an entry the judge would never see.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
