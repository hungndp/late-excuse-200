# Build notes

Competition: u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab
Kit: kit/u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab-kit/
(RULES.txt read first; gate = UTF-8 text, 1–200 characters, not only
white space; judge compares excuses head-to-head on: is an excuse for
being late, funniness, unexpected turn vs the obvious traffic/alarm/cat
route, tight wording, worth repeating.)

Stage only: no push, no bundle, no submit, seen.json untouched.

## Final line (183 chars)

Sorry I'm late: the elevator stopped between floors at 8:06 with bride Maya, I held her bouquet for 31 minutes, and groom Ben is still downstairs paying the string quartet $25 a song.

Design: a sibling comp tonight runs the same brief at a 120-char cap, so
this entry spends the wider gate on a two-beat scene — incident (elevator
stopped at 8:06, 31 minutes holding bride Maya's bouquet) plus a cost
still running (groom Ben downstairs paying the string quartet $25 a
song). Named second parties, precise time/numbers, escalation ending on
a person paying a concrete cost, twist last with no coda, second concrete
detail (the bouquet) instead of adjectives or a second mechanism, and no
alarm/cat/traffic/calendar cliché. Full candidate set and checklist in
DRAFTS.md (10 candidates).

## Files

- main.ts — writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
  (default /output/entry.txt); gate guard (1–200 chars, non-blank,
  single line) plus read-back verification. One full write, edits only
  after that.
- README.md — badges point at hungndp/late-excuse-200; links https://make.fun
- LICENSE — MIT with SPDX-License-Identifier
- .gitignore, DRAFTS.md, BUILD-NOTES.md

## Tests

Ran `node main.ts` twice with separate MAKEFUN_OUTPUT_DIR values:
both runs wrote 183 characters, outputs byte-identical (`cmp` clean),
183 bytes, 1 line, inside the 1–200 gate.

## Git

Local repo on branch main, committed as
hungndp <hungndp@users.noreply.github.com>. Not pushed (stage only).
