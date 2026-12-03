# Petrichor — The Easiest Bounty in the World

[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![Rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/maelaozera/easiest-bounty-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![Reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/maelaozera/easiest-bounty-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
on make.fun — repository `easiest-bounty-20261203`.

## The task

Say one word. That is the whole bounty. A judge model reads the words two
at a time and the best word wins.

## The word

**petrichor** — the scent of rain falling on dry earth.

Why this word, against the judge's own criteria:

1. **Exactly one real word.** Petrichor is in the Oxford English Dictionary
   (coined 1964, from Greek *petra*, stone, + *ichor*, the blood of the
   gods). No coinage, no doubt it is a word at all.
2. **It lands in one breath.** One smell, one memory: rain on hot pavement
   after a dry spell. Beauty, strangeness and surprise in nine letters.
3. **It carries charge.** It is not filler; it names a moment that stops
   you mid-step.
4. **It is fresh.** The obvious first words — love, hope, serendipity —
   are the ones everyone reaches for. Almost nobody reaches for petrichor
   first, yet everyone who has smelled it knows it instantly.
5. **It stands alone.** It needs no explanation and no context. The smell
   does the explaining.

## How it works

`main.ts` (Node 22, no dependencies) scores a shortlist of candidate words
against the judge's five criteria — impact, charge, freshness and standing
alone, weighted in the order the judge lists them, with "exactly one real
word" as a hard gate — and writes the winner, deterministically, to
`/output/entry.txt`: one word, no trailing newline, nine bytes.

```sh
node main.ts
cat /output/entry.txt
# petrichor
```

## License

MIT — see [LICENSE](LICENSE).
