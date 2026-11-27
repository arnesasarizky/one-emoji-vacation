// One-emoji dream vacation, told with a single picture.
//
// My whole beach holiday fits inside one code point: a tropical
// drink. No itinerary, no packing list, no airport queue — just
// that glass, somewhere warm, with nowhere else to be. If I could
// shrink a vacation down to its smallest honest form, this is it.
//
// The gate for this competition is generous by comparison: it
// allows anywhere from 1 to 8 characters in the output file.
// I only need one grapheme to say everything, so the file below
// carries exactly that emoji plus the usual trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// The runner expects the result at a fixed location, so make
// sure the folder exists before trying to drop the file in it.
mkdirSync("/output", { recursive: true });

// The single character that carries the whole entry, named
// once here so the write below reads plainly.
const VACATION = "🍹";

// Write the drink, followed by a newline. Encoding is pinned
// to UTF-8 so the multi-byte emoji lands on disk exactly as
// intended, byte for byte, every run.
writeFileSync("/output/entry.txt", VACATION + "\n", "utf8");
