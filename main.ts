// Guard for the Dec 13 Boost-X list.
//
// Scoring happens on X itself: four quotes from @riskiPadilah0, each
// tied to a separate @makefunai pool entry at or after the floor
// 2130763312912814529, each text carrying the play code
// makefun-husky-melody-freckle, and a like left on every quoted post.
// This file only sanity-checks POSTS.json before it is handed over:
// shape, count, one handle, unique ids, nothing older than the floor.
// A clean list is copied verbatim into the output folder.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const POOL_FLOOR = 2130763312912814529n;
const STATUS_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:([A-Za-z0-9_]{1,15})|i\/web)\/status\/([0-9]+)\/?(?:[?#].*)?$/;
const LABEL = 'boost-x-daily-06';

const inDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(inDir, 'POSTS.json');

function reject(reason: string): never {
  console.error(`${LABEL}: rejected — ${reason}`);
  process.exit(1);
}

function loadList(): unknown[] {
  let raw: string;
  try {
    raw = readFileSync(listPath, 'utf8');
  } catch {
    reject('POSTS.json could not be read');
  }
  let value: unknown;
  try {
    value = JSON.parse(raw!);
  } catch {
    reject('POSTS.json is not valid JSON');
  }
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    reject('POSTS.json must be a JSON object');
  }
  const posts = (value as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) reject('POSTS.json needs a posts array');
  return posts;
}

const entries = loadList();
if (entries.length < 1 || entries.length > 4) {
  reject(`expected 1 to 4 posts, saw ${entries.length}`);
}

const handles = new Set<string>();
const seenIds = new Set<string>();
entries.forEach((entry, position) => {
  if (typeof entry !== 'string' || entry.trim() !== entry || entry === '') {
    reject(`posts[${position}] is not a tidy address string`);
  }
  const parts = STATUS_URL.exec(entry);
  if (parts === null) reject(`posts[${position}] is not an X status address`);
  const handle = parts[1];
  const id = parts[2];
  if (handle !== undefined) handles.add(handle.toLowerCase());
  if (seenIds.has(id)) reject(`status ${id} appears more than once`);
  seenIds.add(id);
  if (BigInt(id) < POOL_FLOOR) {
    reject(`status ${id} sits below the pool floor`);
  }
});
if (handles.size > 1) {
  reject(`posts come from ${handles.size} handles, expected a single one`);
}

mkdirSync(outDir, { recursive: true });
const targetPath = join(outDir, 'POSTS.json');
copyFileSync(listPath, targetPath);
if (!readFileSync(targetPath).equals(readFileSync(listPath))) {
  reject('output copy does not match the source list');
}
const owner = [...handles][0] ?? 'unknown';
const noun = entries.length === 1 ? 'post' : 'posts';
console.log(`${LABEL}: ${entries.length} ${noun} by @${owner} verified and copied`);
