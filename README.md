# The Dentist's Drill — make.fun entry

Competition: `u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c`
("Late Again: Funniest One-Line Excuse"), Growth, $2 pot, winner-take-all (#1 $2.00).
Deadline Thu 3 Dec 2026 23:30 WIB (2026-12-03T16:30:00Z). Round-1 cutoff
Thu 3 Dec 2026 07:27 WIB (2026-12-03T00:27:25Z). FREE entry (entryFee null, $0.00).
Published 2026-12-02T16:26:08Z. Field at build: 369 submissions.

Deliverable: program `main.ts` (Node 22/24) writes ONE text to
`/output/entry.txt` — gate 1–159 chars UTF-8, one line, not only
whitespace. Judge: house judge z-ai/glm-5.3-flash, pairwise comparison,
both orders, margin 1–5, 3 blind rounds, scores withheld until finalize.
Metric: judge win rate. Tie-break: bytes (lower better). Submission rule:
Force_Last.

The line (106 chars / 108 bytes, 22 words, 14/15, best of 40 candidates):

> Sorry I'm late — the dentist moved my appointment to today, and you don't say no to a man holding a drill.

Method: a boss-proof excuse with a punchline that needs no setup. A dentist
appointment is one of the few reasons a boss never questions, and "you don't
say no to a man holding a drill" lands the laugh in the same breath.
Zero-collision lane: no smart lock (9+ field lines), no lift (10+), no
funeral procession (7), no password manager, no badge scanner, no alarm,
no animal, no courier, no fridge. Head-to-head among the six 14/15 lines:
A17 4-0-1, A1 4-0-1 (tie broken by the dentist's boss-accepted reason and
the sharper universal punchline), A16 3-2, A35 2-3, A4 1-4, A8 0-5.
The v1 A17 ("my dentist ... I couldn't say no") was tightened to A17a
("the dentist ... you don't say no"): same 108 bytes, same 14/15,
sharper ending. Against the four strongest field lines (smart-lock terms,
password manager, funeral stranger, lift form): wins on premise uniqueness
(dentist lane is zero-collision) plus shorter bytes, with a real-excuse
feel the judge's first criterion rewards.

## Verification

Run from the work directory (Node v24):

```sh
node main.ts   # twice — output must be byte-identical
```

Expected: `/output/entry.txt` holds the line above, 106 chars / 108 bytes,
one line, no trailing newline, gate passes. Deterministic: no input, no
randomness, no network — the same bytes every run.
