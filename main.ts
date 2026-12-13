// boost-x-daily-06 — entry checker for boost-x-daily-20261213-2000.
//
// The scored artefact is a set of quote posts on X from @riskiPadilah0,
// each answering a different @makefunai pool post (floor
// 2130763312912814529 and later), each carrying make.fun, @makefunai and
// the play code makefun-husky-melody-freckle, with a like on every
// answered make.fun post. POSTS.json lists our posts' addresses; the
// house reads that file from the repository and the counts from X.
//
// This program therefore only guards the list: it parses POSTS.json,
// confirms 1-4 distinct X status addresses from a single account, none
// below the pool floor, then copies the file unchanged into the output
// directory. Exit 0 means the list is well formed.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const FLOOR = 2130763312912814529n;
const ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:([A-Za-z0-9_]{1,15})|i\/web)\/status\/([0-9]+)\/?(?:[?#].*)?$/;

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(sourceDir, 'POSTS.json');

function fail(message: string): never {
  console.error(`boost-x-daily-06: ${message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch {
  fail('POSTS.json is missing or is not valid JSON');
}

const posts =
  parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
    ? (parsed as { posts?: unknown }).posts
    : undefined;
if (!Array.isArray(posts)) fail('POSTS.json must be an object holding a posts array');
if (posts.length < 1 || posts.length > 4) {
  fail(`posts must hold between 1 and 4 addresses, found ${posts.length}`);
}

const accounts = new Set<string>();
const identifiers = new Set<string>();
for (const [index, value] of posts.entries()) {
  if (typeof value !== 'string' || value.trim() !== value || value === '') {
    fail(`posts[${index}] is not a clean address string`);
  }
  const match = ADDRESS.exec(value);
  if (match === null) fail(`posts[${index}] is not an X status address: ${value}`);
  const [, handle, identifier] = match;
  if (handle !== undefined) accounts.add(handle.toLowerCase());
  if (identifiers.has(identifier)) fail(`posts[${index}] repeats status ${identifier}`);
  identifiers.add(identifier);
  if (BigInt(identifier) < FLOOR) {
    fail(`posts[${index}] status ${identifier} predates the pool floor`);
  }
}
if (accounts.size > 1) fail(`posts span ${accounts.size} accounts, expected one`);

mkdirSync(outputDir, { recursive: true });
const destinationPath = join(outputDir, 'POSTS.json');
copyFileSync(sourcePath, destinationPath);
if (!readFileSync(destinationPath).equals(readFileSync(sourcePath))) {
  fail('the copied POSTS.json differs from the source');
}
console.log(
  `boost-x-daily-06: ${posts.length} post(s) from @${[...accounts][0] ?? 'unknown'} copied`,
);
