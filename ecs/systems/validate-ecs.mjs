#!/usr/bin/env node
// Data-Driven ECS Validator & Live Mission Board Generator (zero external dependencies).
// Reads all entity JSON files under ecs/entities/, validates required components,
// enforces anti-hype & frozen-repo invariants, generates DASHBOARD.md (--report),
// and verifies DASHBOARD.md freshness (--check).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ENTITIES_DIR = path.join(ROOT, 'ecs', 'entities');
const DASHBOARD_PATH = path.join(ROOT, 'DASHBOARD.md');
const SNAPSHOT_PATH = path.join(ROOT, 'docs', 'ecs-snapshot.json');
const VALID_KINDS = new Set(['hackathon', 'module', 'poc_batch']);
const VALID_GRADES = new Set(['GREEN', 'YELLOW', 'RED', 'PENDING']);

function loadEntities() {
  if (!fs.existsSync(ENTITIES_DIR)) return [];
  return fs.readdirSync(ENTITIES_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((file) => {
      const full = path.join(ENTITIES_DIR, file);
      const data = JSON.parse(fs.readFileSync(full, 'utf8'));
      return { file, data };
    });
}

function validateEntity({ file, data }) {
  const errors = [];
  if (!data || typeof data.id !== 'string' || !data.id.trim()) errors.push(`${file}: missing non-empty string id`);
  if (!VALID_KINDS.has(data?.kind)) errors.push(`${file}: invalid kind=${data?.kind}`);
  if (!data?.components || typeof data.components !== 'object' || Array.isArray(data.components)) {
    errors.push(`${file}: missing components map`);
    return errors;
  }

  const c = data.components;
  if (data.kind === 'hackathon') {
    for (const req of ['meta', 'rules', 'build_plan', 'submission']) {
      if (!c[req] || typeof c[req] !== 'object') errors.push(`${file}: hackathon missing component.${req}`);
    }
    if (c.meta) {
      for (const f of ['wave', 'name', 'deadline', 'url']) {
        if (c.meta[f] === undefined || c.meta[f] === null || c.meta[f] === '') errors.push(`${file}: meta.${f} required`);
      }
      if (typeof c.meta.prizeUsd !== 'number') errors.push(`${file}: meta.prizeUsd must be a number`);
    }
    if (c.rules) {
      if (typeof c.rules.eligibilityStatus !== 'string' || !c.rules.eligibilityStatus) errors.push(`${file}: rules.eligibilityStatus required`);
      if (typeof c.rules.openToIndividuals !== 'boolean') errors.push(`${file}: rules.openToIndividuals must be boolean`);
      if (!Array.isArray(c.rules.requiredTech) || !Array.isArray(c.rules.deliverables)) errors.push(`${file}: rules.requiredTech and deliverables must be arrays`);
    }
    if (c.build_plan) {
      for (const f of ['coreStack', 'concept', 'disclosedDeps']) {
        if (!c.build_plan[f]) errors.push(`${file}: build_plan.${f} required`);
      }
    }
    if (c.submission) {
      if (typeof c.submission.status !== 'string' || !c.submission.status) errors.push(`${file}: submission.status required`);
      if (typeof c.submission.repoUrl !== 'string') errors.push(`${file}: submission.repoUrl must be string`);
      if (c.submission.repoUrl && c.submission.repoUrl.includes('eyeoverthink-agency')) {
        errors.push(`${file}: FORBIDDEN mutation/reuse of frozen eyeoverthink-agency repo`);
      }
    }
  }

  if (data.kind === 'module') {
    for (const req of ['identity', 'verification']) {
      if (!c[req] || typeof c[req] !== 'object') errors.push(`${file}: module missing component.${req}`);
    }
    if (c.identity) {
      for (const f of ['name', 'repoOrPackage', 'layer']) {
        if (!c.identity[f]) errors.push(`${file}: identity.${f} required`);
      }
    }
    if (c.verification) {
      if (!VALID_GRADES.has(c.verification.grade)) errors.push(`${file}: invalid verification.grade=${c.verification.grade}`);
      if (!c.verification.evidence || !c.verification.notes) errors.push(`${file}: verification.evidence and notes required`);
    }
  }

  if (data.kind === 'poc_batch') {
    if (!c.source || typeof c.source.url !== 'string' || typeof c.source.totalFiles !== 'number' || typeof c.source.uniqueApps !== 'number') {
      errors.push(`${file}: poc_batch missing valid source.{url,totalFiles,uniqueApps}`);
    }
    if (!Array.isArray(c.items) || c.items.length === 0) {
      errors.push(`${file}: poc_batch missing non-empty items[]`);
    } else {
      for (const it of c.items) {
        if (!it?.name || !it?.category || !VALID_GRADES.has(it.grade) || !it?.reason || !it?.nextAction) {
          errors.push(`${file}: poc item ${it?.name ?? '?'} missing required fields or invalid grade`);
        }
      }
    }
  }

  return errors;
}

function renderDashboard(entities) {
  const hacks = entities.filter((e) => e.data.kind === 'hackathon').map((e) => e.data);
  const mods = entities.filter((e) => e.data.kind === 'module').map((e) => e.data);
  const pocs = entities.filter((e) => e.data.kind === 'poc_batch').map((e) => e.data);

  const openCashTotal = hacks
    .filter((h) => h.components.rules.openToIndividuals)
    .reduce((acc, h) => acc + h.components.meta.prizeUsd, 0);

  const lines = [
    '# SVA Foundry — Live ECS Mission Dashboard',
    '',
    '> Auto-generated by `node ecs/systems/validate-ecs.mjs --report`. Frozen `#BuildHybridAI 2026` submission `eyeoverthink/eyeoverthink-agency` (`7a07474`) is locked read-only.',
    '',
    `## 1. Active Hackathon Targets (Data-Driven Queue — \$${openCashTotal.toLocaleString()} Open Eligible Cash Pools)`,
    '',
    '| Wave | Entity | Prize | Deadline | Eligibility | Status | Build Concept & Core Stack |',
    '| ---: | --- | ---: | --- | --- | --- | --- |',
  ];

  hacks.sort((a, b) => (a.components.meta.wave || 99) - (b.components.meta.wave || 99));
  for (const h of hacks) {
    const m = h.components.meta;
    const r = h.components.rules;
    const s = h.components.submission;
    const bp = h.components.build_plan;
    lines.push(`| ${m.wave} | **${m.name}** (\`${h.id}\`) | \$${m.prizeUsd.toLocaleString()} | ${m.deadline} | ${r.eligibilityStatus} | \`${s.status}\` | **${bp.concept}** — ${bp.coreStack} |`);
  }

  lines.push(
    '',
    '## 2. Verified Reusable ECS Modules',
    '',
    '| Module | Grade | Layer | Artifacts | Evidence & Next Step |',
    '| --- | :---: | --- | --- | --- |',
  );
  for (const m of mods) {
    const id = m.components.identity;
    const v = m.components.verification;
    lines.push(`| **${id.name}** (\`${m.id}\`) | **${v.grade}** | ${id.layer} | ${id.repoOrPackage} | ${v.evidence} (${v.notes}) |`);
  }

  if (pocs.length) {
    lines.push('', '## 3. VPS & Local POC Audit Triage', '');
    for (const p of pocs) {
      const counts = { GREEN: 0, YELLOW: 0, RED: 0, PENDING: 0 };
      for (const it of p.components.items) counts[it.grade] = (counts[it.grade] || 0) + 1;
      lines.push(
        `### Batch: \`${p.id}\``,
        `- **Source:** ${p.components.source.url}`,
        `- **Catalog Size:** ${p.components.source.totalFiles.toLocaleString()} HTML files (${p.components.source.uniqueApps} unique normalized apps across ${p.components.source.prefixes ?? '150+'} prefixes)`,
        `- **Triaged Shortlist (${p.components.items.length} items):** GREEN: ${counts.GREEN} · YELLOW: ${counts.YELLOW} · RED: ${counts.RED} · PENDING: ${counts.PENDING}`,
        '',
        '| Artifact / Claim | Category | Grade | Audit Finding | Next Action |',
        '| --- | --- | :---: | --- | --- |',
      );
      for (const it of p.components.items) {
        lines.push(`| \`${it.name}\` | ${it.category} | **${it.grade}** | ${it.reason} | ${it.nextAction} |`);
      }
      lines.push('');
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}

function renderSnapshot(entities) {
  const hackathons = entities
    .filter((e) => e.data.kind === 'hackathon')
    .map((e) => e.data)
    .sort((a, b) => (a.components.meta.wave || 99) - (b.components.meta.wave || 99));
  const modules = entities.filter((e) => e.data.kind === 'module').map((e) => e.data);
  const pocBatches = entities.filter((e) => e.data.kind === 'poc_batch').map((e) => e.data);

  const openCashUsd = hackathons
    .filter((h) => h.components.rules.openToIndividuals)
    .reduce((acc, h) => acc + h.components.meta.prizeUsd, 0);
  const modulesGreen = modules.filter((m) => m.components.verification.grade === 'GREEN').length;

  return JSON.stringify({
    generatedBy: 'validate-ecs.mjs',
    frozenIsolation: 'eyeoverthink/eyeoverthink-agency@7a07474',
    totals: {
      entities: entities.length,
      hackathons: hackathons.length,
      modules: modules.length,
      modulesGreen,
      pocBatches: pocBatches.length,
      openCashUsd,
    },
    hackathons,
    modules,
    pocBatches,
  }, null, 2) + '\n';
}

const entities = loadEntities();
const allErrors = entities.flatMap(validateEntity);
if (allErrors.length) {
  console.error('ECS VALIDATION FAILED:\n' + allErrors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}

const report = renderDashboard(entities);
const snapshot = renderSnapshot(entities);
if (process.argv.includes('--report')) {
  fs.writeFileSync(DASHBOARD_PATH, report, 'utf8');
  fs.mkdirSync(path.dirname(SNAPSHOT_PATH), { recursive: true });
  fs.writeFileSync(SNAPSHOT_PATH, snapshot, 'utf8');
}

if (process.argv.includes('--check')) {
  if (!fs.existsSync(DASHBOARD_PATH)) {
    console.error('DASHBOARD.md missing; run npm run status to generate it.');
    process.exit(1);
  }
  const current = fs.readFileSync(DASHBOARD_PATH, 'utf8').replace(/\r\n/g, '\n');
  if (current !== report) {
    console.error('DASHBOARD.md is stale; run npm run status to regenerate.');
    process.exit(1);
  }
  if (!fs.existsSync(SNAPSHOT_PATH)) {
    console.error('docs/ecs-snapshot.json missing; run npm run status to generate it.');
    process.exit(1);
  }
  const currentSnap = fs.readFileSync(SNAPSHOT_PATH, 'utf8').replace(/\r\n/g, '\n');
  if (currentSnap !== snapshot) {
    console.error('docs/ecs-snapshot.json is stale; run npm run status to regenerate.');
    process.exit(1);
  }
}

console.log(JSON.stringify({
  ok: true,
  entities: entities.length,
  hackathons: entities.filter((e) => e.data.kind === 'hackathon').length,
  modules: entities.filter((e) => e.data.kind === 'module').length,
  pocBatches: entities.filter((e) => e.data.kind === 'poc_batch').length,
  checkedDashboard: process.argv.includes('--check'),
}, null, 2));
