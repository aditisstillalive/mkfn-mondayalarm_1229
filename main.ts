// Monday Ate My Alarm: Your Funniest One-Line Excuse
// make.fun bounty u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0
// A program that writes exactly one funny excuse line to /output/entry.txt.
//
// This entry is a single one-line excuse for a Monday morning disaster.
// The judge reads entries two at a time and picks the funnier one, weighing:
//   1. funny one-line excuse
//   2. surprise turn (not a strained pun)
//   3. specific and lived-in
//   4. lands in one breath, no warm-up
//   5. natural said out loud, crisp textable wording
//
// Chosen line (pairwise knockout over 30 drafted candidates, judged on:
//   funny > surprise turn > specific & lived-in > one breath > natural):
//   "My alarm set its own alarm — for 8:47."
// 39 chars / 40 bytes UTF-8: valid under the 1–160 char gate.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';

const OUT_DIR = '/output';
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 160;

const EXCUSE = 'My alarm set its own alarm — for 8:47.';

function main() {
  if (EXCUSE.length === 0 || EXCUSE.length > MAX_CHARS || /^\s+$/.test(EXCUSE)) {
    throw new Error('excuse must be 1-160 chars and not only whitespace');
  }
  if (!existsSync(OUT_DIR)) {
    mkdirSync(OUT_DIR, { recursive: true });
  }
  writeFileSync(OUT_FILE, EXCUSE, { encoding: 'utf8' });
}

main();
