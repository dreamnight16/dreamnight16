import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const readmePath = path.join(root, 'README.md');
const text = fs.readFileSync(readmePath, 'utf8');
const failures = [];

const localTargets = new Set();
for (const match of text.matchAll(/<(?:img|source)\b[^>]*?(?:src|srcset)="([^"]+)"/g)) {
  localTargets.add(match[1]);
}
for (const match of text.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
  localTargets.add(match[1]);
}
for (const match of text.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
  localTargets.add(match[1]);
}

for (const raw of localTargets) {
  if (/^(https?:|mailto:|#)/i.test(raw)) continue;
  const clean = raw.split('#')[0];
  if (!clean) continue;
  const target = path.resolve(root, decodeURIComponent(clean));
  if (!fs.existsSync(target)) failures.push(`missing local asset: ${raw}`);
}

const safeDir = (p) => path.resolve(root, p);
for (const asset of [
  'assets/profile-light.svg',
  'assets/profile-dark.svg',
  'assets/profile-mobile-light.svg',
  'assets/profile-mobile-dark.svg',
]) {
  const target = safeDir(asset);
  if (!fs.existsSync(target)) {
    failures.push(`missing banner asset: ${asset}`);
  } else if (!fs.readFileSync(target, 'utf8').startsWith('<svg')) {
    failures.push(`not an SVG: ${asset}`);
  }
}

const repos = new Map();
for (const match of text.matchAll(/https:\/\/github\.com\/dreamnight16\/([A-Za-z0-9_.-]+)/g)) {
  if (!repos.has(match[1])) repos.set(match[1], match[0]);
}

const headers = { 'User-Agent': 'dreamnight-profile-readme-check' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const names = [...repos.keys()];
let cursor = 0;
async function worker() {
  while (cursor < names.length) {
    const name = names[cursor++];
    const url = `https://api.github.com/repos/dreamnight16/${name}`;
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
      if (res.status === 404) failures.push(`missing repository link: ${repos.get(name)}`);
      else if (!res.ok) failures.push(`repository check failed (${res.status}): ${repos.get(name)}`);
    } catch (error) {
      failures.push(`repository check error: ${repos.get(name)}: ${error.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`README check passed: ${localTargets.size} local targets, ${names.length} GitHub repositories.`);
