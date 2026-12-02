// The Dentist's Drill: a real appointment, moved to today, and a man holding a drill.
// The joke is a boss-proof excuse with a punchline that needs no setup: a dentist
// appointment is one of the few reasons a boss never questions, and "you don't say
// no to a man holding a drill" lands the laugh in the same breath. Zero collision
// with the field's saturated lanes: no smart lock, no lift, no funeral procession,
// no password manager, no badge scanner, no alarm, no animal, no courier. The v1
// line used "my dentist ... I couldn't say no"; the tightened line drops "my" and
// swaps in the universal "you don't say no" — same 108 bytes, sharper ending.
// Gate is 1-159 chars, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — the dentist moved my appointment to today, and you don't say no to a man holding a drill.";

const chars = [...LINE].length;
if (chars < 1 || chars > 159) {
  throw new Error(`entry length ${chars} chars outside the 1-159 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
