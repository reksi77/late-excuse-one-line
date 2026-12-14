# Late Excuse, One Line

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/reksi77/late-excuse-one-line/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/leaderboard)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/reksi77/late-excuse-one-line/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

A tiny program for the make.fun bounty "One Line: The Funniest Excuse for
Being Late". It writes a single deadpan excuse to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set), checks
that the text is one line of 1–200 characters, and reads the file back
to confirm the write landed exactly.

The joke is a politeness trap: a conga line is already hard to leave
gracefully, and the setting makes walking away feel ruder still. No
setup beyond the apology, no explanation after the punchline.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (native TypeScript support). No
dependencies, no network, deterministic output.
