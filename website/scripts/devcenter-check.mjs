#!/usr/bin/env node
// Runs after `docusaurus build`: checks the links the two Altium Developer Center pages make into this site
// (DEVELOPER_CENTER_INBOUND in pages.cjs). Those pages live on the portal, not in this repository, so a page moved or a
// heading renamed here would break them silently. Fails on a link that does not resolve to a built page (in its
// trailing-slash form) and, for a #fragment, to an id on that page.
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlIds, pageTarget } from './search-check.mjs';

const require = createRequire(import.meta.url);
const { DEVELOPER_CENTER_INBOUND } = require('../pages.cjs');

// Problem with one site path (`/how-it-works/#what-the-assistant-actually-sees`), or null. `readPage(file)` returns a
// built page's HTML or null.
export function linkProblem(path, { readPage }) {
  const [route] = path.split('#');
  if (!route.startsWith('/') || !route.endsWith('/')) return `${path}: use the site path with its trailing slash`;
  const { file, anchor } = pageTarget(path);
  const html = readPage(file);
  if (html === null) return `${path}: no page build/${file}`;
  if (anchor !== null && !htmlIds(html).has(anchor)) return `${path}: no heading #${anchor} on that page`;
  return null;
}

export function runDevcenterCheck({ buildDir = 'build', links = DEVELOPER_CENTER_INBOUND } = {}) {
  if (!existsSync(buildDir)) throw new Error(`devcenter:check: ${buildDir} not found; run docusaurus build first`);
  const readPage = (file) => {
    const path = join(buildDir, file);
    return existsSync(path) ? readFileSync(path, 'utf8') : null;
  };
  const problems = links.map((path) => linkProblem(path, { readPage })).filter(Boolean);
  return { links: links.length, problems };
}

if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  const { links, problems } = runDevcenterCheck();
  for (const message of problems) console.error(`devcenter:check: ${message}`);
  console.log(`devcenter:check: ${links} links from the Developer Center pages checked, ${problems.length} problem(s)`);
  if (problems.length) process.exit(1);
}
