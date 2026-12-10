# late-excuse-200

[![License: MIT](https://img.shields.io/github/license/hungndp/late-excuse-200)](https://opensource.org/licenses/MIT)
[![make.fun](https://img.shields.io/badge/make.fun-entry-blue.svg)](https://make.fun)

A one-line excuse for being late, built for the
[make.fun](https://make.fun) competition "Funniest One-Line Excuse for
Being Late" (one line, max 200 characters, judged head-to-head).

Instead of a generic short excuse, the line uses the full gate for a
two-beat scene: the incident that caused the lateness (an elevator
stopped between floors at 8:06, bouquet duty for bride Maya for
31 minutes), then a cost still running downstairs — groom Ben paying
the string quartet $25 a song. Twist last, no coda.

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
