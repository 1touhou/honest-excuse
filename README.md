# The Honest Excuse

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/1touhou/honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/1touhou/honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme)

> Sorry, I finished the easy 80% on Monday so I could feel ahead all week, then met the hard 20% at 4 p.m. today, where it had been waiting with a spreadsheet.

## What it does

`main.ts` writes that one line — the excuse you give your boss for missing a deadline, honest enough it might actually work — to `/output/entry.txt` (or to `$OUTPUT` when set). Before writing, it validates the line in code: 1–280 characters, a single line with no control characters, not blank or padded, no double spaces, and ending with sentence punctuation. It creates the output directory if needed, writes the line as UTF-8, then reads the file back and byte-verifies it against the intended text before printing the line.

Node standard library only; no dependencies.

## Run

```sh
OUTPUT=/tmp/honest-entry.txt node --experimental-strip-types main.ts
```

<sub>Built for the [make.fun](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?ref=3bes5xfn) bounty "The Honest Excuse".</sub>
