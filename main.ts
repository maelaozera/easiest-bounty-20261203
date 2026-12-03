// SPDX-License-Identifier: MIT
// main.ts — "The Easiest Bounty in the World"
// (u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
//
// The task: write exactly one word to /output/entry.txt. An AI judge reads
// the words two at a time and picks the better one, weighing, most important
// first:
//   1. exactly one real word,
//   2. it lands in one breath (beauty, humour, strangeness, power, surprise),
//   3. it carries charge, not filler,
//   4. it is fresh and unexpected, not the obvious first word,
//   5. it stands alone with no explanation or context.
//
// This program does not guess. It scores a shortlist of candidate words
// against those five criteria and writes the winner, deterministically.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  word: string;
  // Each criterion scored 0-5 by the reasoning below; the weights follow
  // the judge's order: criterion 1 is a hard gate, the rest are weighted
  // in the order the judge lists them.
  oneWord: number; // exactly one real dictionary word
  impact: number; // lands in one breath: beauty / humour / strangeness / power
  charge: number; // carries charge rather than reading as filler
  freshness: number; // fresh and unexpected, not the obvious first word
  standalone: number; // needs no explanation or context to hit
};

const CANDIDATES: Candidate[] = [
  {
    word: "petrichor",
    // A real word (Oxford English Dictionary, coined 1964): the scent of
    // rain falling on dry earth. One breath of sensory memory — everyone
    // who has smelled it knows it instantly, yet almost nobody reaches
    // for it first. Beauty + strangeness + surprise, and it needs no
    // context at all: the smell does the explaining.
    oneWord: 5,
    impact: 5,
    charge: 5,
    freshness: 4,
    standalone: 5,
  },
  {
    word: "sonder",
    // The realisation that every passer-by lives a life as vivid as your
    // own. Powerful and strange, but a recent coinage (Dictionary of
    // Obscure Sorrows, 2012) — a judge may doubt it is a word at all,
    // and it needs a gloss to land, which costs it on criteria 1 and 5.
    oneWord: 3,
    impact: 5,
    charge: 5,
    freshness: 4,
    standalone: 3,
  },
  {
    word: "serendipity",
    // Beautiful and well loved — too well loved. It is the first word
    // anyone reaches for in a "most beautiful word" contest, so it fails
    // criterion 4 against any fresher rival, however pretty it sounds.
    oneWord: 5,
    impact: 4,
    charge: 3,
    freshness: 1,
    standalone: 5,
  },
  {
    word: "apricity",
    // The warmth of the sun in winter. Lovely and rare, but fainter than
    // petrichor: it names a mild comfort, not a moment that stops you.
    // A judge weighing impact first will usually prefer the rain.
    oneWord: 5,
    impact: 3,
    charge: 3,
    freshness: 5,
    standalone: 4,
  },
  {
    word: "love",
    // The most powerful word there is — and the most obvious. It is the
    // first word anyone would reach for, it reads as filler in a contest
    // like this, and it says nothing unexpected. Freshness kills it.
    oneWord: 5,
    impact: 4,
    charge: 2,
    freshness: 0,
    standalone: 5,
  },
  {
    word: "psithurism",
    // The sound of wind in the trees. Exotic and musical, but so obscure
    // that most readers — judge included — must stop and wonder whether
    // it is a word at all. It fails criterion 5: it needs a dictionary.
    oneWord: 4,
    impact: 4,
    charge: 3,
    freshness: 5,
    standalone: 2,
  },
  {
    word: "defenestration",
    // Funny and strange, and a real word. But its charge is a joke that
    // lands once and fades; against a word that makes the reader feel
    // something, humour alone is the thinner hit.
    oneWord: 5,
    impact: 4,
    charge: 3,
    freshness: 3,
    standalone: 4,
  },
  {
    word: "ephemeral",
    // Beautiful, true, and everywhere. It is on every "beautiful words"
    // list ever written, which is exactly what criterion 4 punishes.
    oneWord: 5,
    impact: 3,
    charge: 3,
    freshness: 1,
    standalone: 5,
  },
];

// Weights follow the judge's order: impact first among the scored
// criteria, then charge, freshness, standalone. A candidate that is not
// exactly one real word is disqualified outright (criterion 1).
const WEIGHTS = { impact: 4, charge: 3, freshness: 2, standalone: 1 };

function score(candidate: Candidate): number {
  if (candidate.oneWord < 5) return -1;
  return (
    candidate.impact * WEIGHTS.impact +
    candidate.charge * WEIGHTS.charge +
    candidate.freshness * WEIGHTS.freshness +
    candidate.standalone * WEIGHTS.standalone
  );
}

function pickWord(candidates: Candidate[]): string {
  let best: Candidate | null = null;
  let bestScore = -Infinity;
  for (const candidate of candidates) {
    const value = score(candidate);
    if (value > bestScore) {
      bestScore = value;
      best = candidate;
    }
  }
  if (best === null) {
    throw new Error("no candidate word survived the gate");
  }
  return best.word;
}

const word = pickWord(CANDIDATES);

// The gate allows 1-280 characters of UTF-8 text, not only whitespace.
// One word, no trailing newline, no extra bytes: the entry is the word
// and nothing else, and fewer bytes also wins the exact-tie tie-break.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(`wrote one word to /output/entry.txt: ${word}`);
