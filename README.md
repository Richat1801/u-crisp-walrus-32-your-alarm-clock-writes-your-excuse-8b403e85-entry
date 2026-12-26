# Your Alarm Clock Writes Your Excuse Note

[![make.fun bounty](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/Richat1801/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85/Richat1801/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85)

Entry for the [make.fun bounty](https://make.fun/bounty/u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85):
one funny line, at most 200 characters — the excuse note an alarm clock
would write for making its owner late, in the clock's own voice.

`main.ts` (Node standard library only, deterministic, no network) holds a
bank of original candidate notes and scores each one against the published
judge criteria — on subject, a payoff that lands, the clock owning the blame
in its own voice, fast sharp reading, and a fresh twist over stock clock
puns. The winner is written to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that is set). Set `MAKEFUN_DEBUG=1`
to print the full ranked table.

Run it:

```sh
node main.ts
```
