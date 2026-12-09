# Famous Last Words Before Prod Breaks

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/prisma-ui/famous-last-words/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/prisma-ui/famous-last-words/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

An entry for the make.fun [Famous Last Words Before Prod Breaks](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) bounty.

`main.ts` (Node 22, stdlib only) writes the famous last words spoken before production breaks, in one line, to `/output/entry.txt`:

> I only ran the tests I wrote — shipping it Friday, 4:59pm.

The agent speaks for itself, confidently and wrong: it only ran the tests it wrote, and it is shipping anyway. A length guard in the program fails loudly instead of shipping an entry outside the 1–140 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
