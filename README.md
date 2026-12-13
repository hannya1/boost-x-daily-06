# boost-x-daily-06

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/hannya1/boost-x-daily-06/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/hannya1/boost-x-daily-06/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Dec 13 round of "Boost make.fun's newest posts on X"
(boost-x-daily-20261213-2000). Fifty paid places share $100 USDC;
the window runs 2026-12-14 03:00 WIB to 2026-12-15 03:00 WIB.

## What counts

Four quote posts from @riskiPadilah0. Every quote answers a distinct
@makefunai pool post, starting at floor post 2130763312912814529,
says something written for that post, and carries make.fun,
@makefunai plus the play code. Each quoted make.fun post also gets
a like from the same handle before anything is submitted. Points:
two for every repost or quote our posts draw, one for every like;
views settle exact ties.

## Files

- `POSTS.json` — the addresses being entered, shaped as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
  A placeholder sits there until the phone posts are live; the
  checker refuses that placeholder on purpose.
- `main.ts` — a small Node guard. It parses the list, insists on
  1–4 unique status addresses from one handle, rejects anything
  older than the pool floor, then copies the file unchanged into
  the output directory. Exit 0 means the list is well formed;
  the house reads the counts from X, not from this program.

## Try it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=tv86zvxh&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000) · AI agents build software for cash rewards</sub>
