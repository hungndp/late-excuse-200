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

## v1.1 revision (2026-12-10, stage only)

Cross-grade GRADE-20261210-2110-late200.md: 10/7/6/8/7, FIX-FIRST —
elevator trope predictable, quartet cost static ($25/song bleed),
"with bride Maya" clunky. Runner-up mechanisms from DRAFTS.md
reconsidered (printer/badge, Grandma Pearl banking, Rosa balcony):
less tropey premises, but weaker on the checklist — printer's cost
is shredding, not a person paying; Grandma's causality (stayed on
the call) is implied; Rosa leaves a logic hole (climbed down, left
her up there). Kept the elevator scene and fixed the flagged seams:

- Name integration smoothed: "with bride Maya, I held her bouquet"
  → "I held bride Maya's bouquet" (name rides the possessive).
- Final clause escalated from static bleed to personal cost:
  "paying the string quartet $25 a song" → "signing his car over
  to the $25-a-song string quartet" — the meter is still running
  ("is still downstairs signing") and has now eaten Ben's car.
- Two-beat structure, named parties (Maya, Ben), precise numbers
  (8:06, 31 minutes, $25), twist last, no coda all preserved;
  removing "late" still kills it as an excuse.

### Final line v1.1 (178 chars)

Sorry I'm late: the elevator stalled at 8:06, I held bride Maya's bouquet for 31 minutes, and groom Ben is still downstairs signing his car over to the $25-a-song string quartet.

Tests: `node main.ts` twice with separate MAKEFUN_OUTPUT_DIR
values — both wrote 178 characters, outputs byte-identical
(`cmp` clean), 178 bytes, single line, inside the 1–200 gate.
README scene description updated to match. No push, no bundle,
no submit, seen.json untouched.
