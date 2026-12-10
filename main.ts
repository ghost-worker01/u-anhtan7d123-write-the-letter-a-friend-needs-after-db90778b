// u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — a short, warm letter to a friend
// who has just sent crypto to the wrong wallet address — to
// /output/entry.txt (gate: UTF-8 text, 1 to 700 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// The numbers in the letter are specific on purpose: $340 is the amount lost
// to one wrong letter in the address, and one dollar is the test transfer
// that would have caught it — a lesson lands harder as a receipt than as
// a round estimate. One lesson only: always send a test transfer first.
// The letter names the feeling (the stomach-drop of seeing the wrong letter
// after pressing send), gives that one honest lesson, and ends by offering
// company — "we send the test dollar together" — instead of a pep talk.
// The kicker matters: the last clause turns a solo rule into a shared
// ritual, so the friend leaves steadier and less alone, not just warned.
// No clock, no network: the letter is a fixed string, so the lesson is the
// same no matter when the entry runs.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Dear Sam,\n\nI know that feeling — you triple-checked the address, pressed send, and then saw the one wrong letter. $340, gone to a stranger's wallet, and there is no undo button anywhere. I have stared at that same screen.\n\nHere is the one thing that mistake bought you: from now on, send a test first. One dollar, wait until it lands, then send the rest. It feels silly until the day it saves you.\n\nYou did not lose your judgment. You lost $340 to a copy-paste. And next time, we send the test dollar together.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
// The grader hands /output over as a root-owned mount point, so the program never removes the directory itself — only the files inside it.
// mkdirSync with recursive: true creates the output dir if it is missing, and is a no-op when it already exists.
// Only node:fs and node:path are used: no dependencies to install, nothing to download, nothing that can drift between runs.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
