# Vowel Heist — Steal Back the Stolen Vowels

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nimonandang15/vowel-heist/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nimonandang15/vowel-heist/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) on make.fun.

A small, complete word game for make.fun's **Build a Word Game People Want to Play**
bounty. Someone stole the vowels from every word — `C_MPUT_R` — and you have ten rounds,
three hearts and a 25-second clock per word to steal them back.

## The twist

You never see the vowels. Only the consonants and a one-line clue. Type the whole word
and press Enter: fast restores pay more (+100 base, plus time and streak bonuses). A wrong
word costs a heart. `H` buys back one vowel (−15 points), `S` skips the word (−25).

## Play

Serve `game/` with any static server — no build step, no network, no install:

```sh
node serve.ts
# open http://localhost:8080
```

Keyboard: type letters · `Enter` submit · `Backspace` delete · `Esc` pause · `R` play again.
Mouse: click to start / submit, or the on-screen **HINT** (−15 points, buys back one vowel)
and **SKIP** (−25 points) buttons.

## Files

- `game/` — the game: `index.html` plus `src/` modules (`config`, `words`, `random`,
  `audio`, `world`, `input`, `render`, `shots`, `main`). 96 words in 6 categories.
- `main.ts` — hands the game in: copies `game/` + `screenshots/` and writes `dossier.json`.
- `screenshots/` — 3 real renders of the game's own code (`?shot=start|play|end`).
- `vendor/makefun-game.ts` — the dossier library from the bounty kit, unchanged.

## Entry

- Competition: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
- Pot: $100 USDC, 10 paid places. Deadline: 2026-12-06 20:00 UTC.
