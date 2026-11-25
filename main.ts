// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// It copies POSTS.json from the repository root to /output/POSTS.json, where
// the house reads it. That is all the program has to do. The entry is the
// posts themselves: posts of your own on X, all from @FatirZain12, each one a
// quote of, or a direct reply to, a different one of make.fun's newest posts
// on x.com/makefunai, with make.fun or @makefunai and your play code in each
// one's own words. POSTS.json names them, and the house reads their reposts,
// quotes and likes from X. Nothing this program writes about the posts counts.
//
// Before copying, the program reads POSTS.json back and checks its shape:
// it must parse as JSON and be an object of the form {"posts": [...]}. A file
// that fails that check stops the run with a non-zero exit instead of
// copying a broken list into /output.
//
// The POSTS.json this repository ships holds a placeholder address, so the
// house gate refuses it as it stands. Replace it with your own posts'
// addresses before you submit; see POST-DRAFT.md for the texts to post and
// SUBMIT-CHECKLIST.md for the steps.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');

// Read the list back first: the copy below must never ship a file this
// program could not even parse.
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be a JSON object of the shape {"posts": [...]}');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.some((item) => typeof item !== 'string' || item.length === 0)) {
  console.error('POSTS.json: every entry of "posts" must be a non-empty post address string');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(sourcePath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
