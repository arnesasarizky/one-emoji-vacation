// One Emoji, One Dream Vacation — u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
// Writes exactly one emoji to /output/entry.txt: a tropical drink, the
// whole beach-bar dream vacation in a single code point — sand, sea,
// sunset and a cold drink with a little umbrella, no words needed.
// The gate allows UTF-8 text of 1 to 8 characters, so this program
// writes the emoji plus a trailing newline and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const VACATION = "🍹";
writeFileSync("/output/entry.txt", VACATION + "\n", "utf8");
