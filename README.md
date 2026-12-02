# Drama Queen Houseplant

[![make.fun](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![Rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/layerport/drama-queen-houseplant/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![Reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/layerport/drama-queen-houseplant/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for the [Drama Queen Houseplant](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes a single line — the complaint
of a houseplant nobody has watered — to `/output/entry.txt`.

The plant has been counting: 47 days without water. It has updated its will,
left the windowsill to the cactus, and left its owner nothing but its
judgment. One line, one voice, no trailing newline.

The entry line is 112 characters long:

> Day 47 without water: I've updated my will, the cactus gets the windowsill, and you get nothing but my judgment.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.

## License

MIT — see [LICENSE](LICENSE).
