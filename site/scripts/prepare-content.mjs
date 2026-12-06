#!/usr/bin/env node
/**
 * Shared-source bridge for the Mimir GitHub Pages site.
 *
 * Keeps the website 100% in sync with the repository without committing
 * duplicate Markdown files or image assets:
 *   1. Mirrors ../docs/*.md (plus root ARCHITECTURE.md & SECURITY.md) ->
 *      site/src/docs/<slug>.md while rewriting relative links so both GitHub
 *      and VitePress resolve cleanly with zero dead links.
 *   2. Extracts workspace version from ../Cargo.toml into
 *      site/src/.generated/site-meta.json.
 *   3. Mirrors ../assets/brand/mimir-icon.svg & mimir-icon-64.png ->
 *      site/src/public/.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(SITE_ROOT, '..');
const REPO_BLOB = 'https://github.com/skullzarmy/Mimir/blob/main';

const DOC_MAP = {
  'GETTING-STARTED.md': 'getting-started',
  'CAPTURE-AND-DIARIZATION.md': 'capture-and-diarization',
  'CALENDAR-AND-CALL-APPS.md': 'calendar-and-call-apps',
  'MCP-AND-ASSISTANTS.md': 'mcp-and-assistants',
  'LOCAL-INFERENCE-USBUDDY.md': 'local-inference-usbuddy',
};

const ROOT_DOC_MAP = {
  'ARCHITECTURE.md': 'architecture',
  'SECURITY.md': 'security',
};

const ROOT_GITHUB_FILES = new Set(['README.md', 'LICENSE', 'REQUIREMENTS.md', 'ROADMAP.md']);

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rewriteDocLinks(markdown, { isRootDoc = false } = {}) {
  return markdown.replace(/\]\(([^)]+)\)/g, (full, target) => {
    if (
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('#') ||
      target.startsWith('mailto:')
    ) {
      return full;
    }

    const [rawPath, hash = ''] = target.split('#');
    const suffix = hash ? `#${hash}` : '';
    const baseName = path.basename(rawPath);

    if (DOC_MAP[baseName]) {
      return `](/docs/${DOC_MAP[baseName]}${suffix})`;
    }
    if (ROOT_DOC_MAP[baseName]) {
      return `](/docs/${ROOT_DOC_MAP[baseName]}${suffix})`;
    }
    if (rawPath.startsWith('../')) {
      const repoRel = rawPath.replace(/^\.\.\//, '');
      return `](${REPO_BLOB}/${repoRel}${suffix})`;
    }
    if (isRootDoc && ROOT_GITHUB_FILES.has(rawPath)) {
      return `](${REPO_BLOB}/${rawPath}${suffix})`;
    }
    return full;
  });
}

function syncDocs() {
  const outDocsDir = path.join(SITE_ROOT, 'src', 'docs');
  fs.rmSync(outDocsDir, { recursive: true, force: true });
  ensureDir(outDocsDir);

  for (const [srcName, slug] of Object.entries(DOC_MAP)) {
    const srcPath = path.join(REPO_ROOT, 'docs', srcName);
    if (!fs.existsSync(srcPath)) continue;
    const raw = fs.readFileSync(srcPath, 'utf8');
    fs.writeFileSync(path.join(outDocsDir, `${slug}.md`), rewriteDocLinks(raw));
  }

  for (const [srcName, slug] of Object.entries(ROOT_DOC_MAP)) {
    const srcPath = path.join(REPO_ROOT, srcName);
    if (!fs.existsSync(srcPath)) continue;
    const raw = fs.readFileSync(srcPath, 'utf8');
    fs.writeFileSync(
      path.join(outDocsDir, `${slug}.md`),
      rewriteDocLinks(raw, { isRootDoc: true })
    );
  }
}

function syncMeta() {
  const cargoToml = fs.readFileSync(path.join(REPO_ROOT, 'Cargo.toml'), 'utf8');
  const match = cargoToml.match(/^version\s*=\s*"([^"]+)"/m);
  const version = match ? match[1] : '0.0.2';

  const genDir = path.join(SITE_ROOT, 'src', '.generated');
  ensureDir(genDir);
  fs.writeFileSync(
    path.join(genDir, 'site-meta.json'),
    JSON.stringify({ version }, null, 2) + '\n'
  );
}

function syncAssets() {
  const publicDir = path.join(SITE_ROOT, 'src', 'public');
  ensureDir(publicDir);
  const iconSvg = path.join(REPO_ROOT, 'assets', 'brand', 'mimir-icon.svg');
  const iconPng = path.join(REPO_ROOT, 'assets', 'brand', 'mimir-icon-64.png');
  if (fs.existsSync(iconSvg)) {
    fs.copyFileSync(iconSvg, path.join(publicDir, 'mimir-icon.svg'));
  }
  if (fs.existsSync(iconPng)) {
    fs.copyFileSync(iconPng, path.join(publicDir, 'icon.png'));
  }
}

syncDocs();
syncMeta();
syncAssets();
