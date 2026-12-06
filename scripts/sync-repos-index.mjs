#!/usr/bin/env node
// Read-only GitHub API indexer for all public eyeoverthink/* repositories.
// Writes REPOS_INDEX.md and docs/repos.json inside sva-foundry without touching any other repo.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OWNER = 'eyeoverthink';
const TOKEN = process.env.GITHUB_TOKEN || '';

async function fetchAllPublicRepos() {
  const headers = {
    'accept': 'application/vnd.github+json',
    'user-agent': 'sva-foundry-repo-indexer',
  };
  if (TOKEN) headers.authorization = `Bearer ${TOKEN}`;

  const all = [];
  for (let page = 1; page <= 5; page++) {
    const url = `https://api.github.com/users/${OWNER}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`;
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`GitHub API error ${res.status}: ${await res.text()}`);
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < 100) break;
  }

  return all
    .filter((r) => !r.private && !r.fork)
    .sort((a, b) => String(b.pushed_at || '').localeCompare(String(a.pushed_at || '')))
    .map((r) => ({
      name: r.name,
      htmlUrl: r.html_url,
      description: (r.description || '').replace(/\|/g, '/').trim(),
      language: r.language || '-',
      stars: r.stargazers_count || 0,
      hasPages: Boolean(r.has_pages),
      pagesUrl: r.has_pages ? `https://${OWNER}.github.io/${r.name}/` : '',
      pushedAt: r.pushed_at || '',
      defaultBranch: r.default_branch || 'main',
    }));
}

const repos = await fetchAllPublicRepos();

const jsonOut = {
  owner: OWNER,
  totalPublicRepos: repos.length,
  repos,
};
fs.writeFileSync(path.join(ROOT, 'docs', 'repos.json'), JSON.stringify(jsonOut, null, 2) + '\n', 'utf8');

const lines = [
  `# ${OWNER} — Live Public Repository Index (${repos.length} Repos)`,
  '',
  'Auto-synced hourly from the public GitHub API by `.github/workflows/sync-repos.yml`. Read-only across all other repos — never modifies any hackathon or package repository.',
  '',
  '| # | Repository | Language | Stars | Live Pages | Last Pushed (UTC) | Description |',
  '| :---: | --- | --- | ---: | --- | --- | --- |',
];

repos.forEach((r, idx) => {
  const pages = r.pagesUrl ? `[Live](${r.pagesUrl})` : '—';
  const desc = r.description.length > 90 ? r.description.slice(0, 87) + '...' : (r.description || '—');
  lines.push(`| ${idx + 1} | [${r.name}](${r.htmlUrl}) | ${r.language} | ${r.stars} | ${pages} | \`${r.pushedAt}\` | ${desc} |`);
});

fs.writeFileSync(path.join(ROOT, 'REPOS_INDEX.md'), lines.join('\n') + '\n', 'utf8');
console.log(JSON.stringify({ ok: true, owner: OWNER, totalPublicRepos: repos.length, latest: repos[0]?.name || null }));
