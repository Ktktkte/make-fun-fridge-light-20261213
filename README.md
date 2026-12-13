# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/Ktktkte/make-fun-fridge-light-20261213/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/Ktktkte/make-fun-fridge-light-20261213/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

A program that writes one funny line — 160 characters or fewer — spoken by the fridge light at 3 a.m., while somebody stands at the open door eating cold lasagna, mumbling "just one bite to check it's still cold," and planning to blame the dog at breakfast. The light has watched this exact scene four nights running, and it keeps receipts.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-light-out node main.ts
cat /tmp/fridge-light-out/entry.txt
```

Requires Node.js 20+. The program is deterministic: every run writes the same bytes to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
