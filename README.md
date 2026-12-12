# late-excuse-200

![make.fun competition](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab.svg)
![make.fun rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/hungndp/late-excuse-200/rank.svg)
![make.fun reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab/hungndp/late-excuse-200/reward.svg)

A one-line excuse for being late, built for the
[make.fun](https://make.fun) competition "Funniest One-Line Excuse for
Being Late" (one line, max 200 characters, judged head-to-head).

Instead of a generic short excuse, the line uses the full gate for a
two-beat scene: the rescue that caused the lateness (Linh's wedding
dress pulled from a shredder at 8:04, 33 minutes unpicking 214 paper
teeth), then a cost still running — she walks down the aisle in a
dress that hums when she turns. Twist last, no coda.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), guarding the 1–200 character,
single-line gate and verifying the file by reading it back.

Repository: https://github.com/hungndp/late-excuse-200

## License

MIT — see [LICENSE](LICENSE).
