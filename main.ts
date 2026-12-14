// One Line: The Funniest Excuse for Being Late — 200 chars max.
//
// Judge criteria, in order: (1) one funny excuse for being late, a
// single line; (2) lands as a joke in two seconds with a clear
// punchline; (3) specific and absurd, concrete details over a generic
// excuse; (4) surprising and deadpan, an excuse nobody would dare say
// out loud, no winking or explaining; (5) shorter and cleaner.
//
// Candidates drafted:
//  A. "Sorry I'm late, my neighbor's Roomba escaped and herded my shoes
//     into the elevator, and I had to negotiate their release."
//  B. "Sorry I'm late — my houseplant staged an intervention about my
//     screen time and hid my keys until I apologized to it by name."
//  C. "Sorry I'm late, I followed my own location dot home because I
//     trusted it more than I trust myself."
// B wins: the intervention is absurd but instantly pictured, "by name"
// is the deadpan detail nobody would dare admit, and it needs no setup.

import { mkdirSync, writeFileSync } from "node:fs";

const OPENING = "Sorry I'm late — my houseplant staged an intervention about my screen time";
// Revision: naming the plant makes the apology concrete and stranger —
// an unnamed plant is a gag, "Gerald" is a confession.
// Fixer revision: "Gerald the fern" plus "and meant it" — the species
// makes the intervention absurdly specific (criterion 3), and having
// to mean the apology is the deadpan admission nobody would dare say.
const TURN = " and hid my keys until I apologized to Gerald the fern by name and meant it.";
const LINE = OPENING + TURN;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`late-excuse line is ${LINE.length} characters, outside the 1-200 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
