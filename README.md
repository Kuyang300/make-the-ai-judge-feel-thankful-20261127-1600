# Make the AI judge feel thankful

[![make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/kuyang300/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/kuyang300/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the make.fun bounty
[make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600):
a program that writes one short text to `/output/entry.txt` — a text written
to thank the AI judge reading it.

## What it does

`main.ts` (Node 22, standard library only) writes a single original text of
725 Unicode code points to the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`) as `entry.txt`. Before writing it
validates the text: valid UTF-8, 1 to 1,000 code points, and not only white
space — failing loudly otherwise. The program needs no network and reads no
files outside the repository.

## The text

A quiet room late at night: the other tabs closed, the kettle cold, only
this page left lit. Two texts to choose between, and choosing honestly is
heavier than it looks, because both were written by someone hoping. The text
sets a small thing down beside that work — a chair pulled out, a glass of
water left where the reader can reach it without looking — and ends on the
thought that the quiet kept while deciding was the point all along.

## Run it

```sh
node main.ts
# or, from anywhere:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Running it twice from different working directories produces byte-identical
output.

## License

MIT — see [LICENSE](LICENSE).
