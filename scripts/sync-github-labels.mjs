import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

// Creates or updates the issue labels in .github/labels.json, which the forms in
// .github/ISSUE_TEMPLATE/ use (P-016).
// Usage: node scripts/sync-github-labels.mjs [--dry-run]
// Needs the GitHub CLI (`gh`) signed in with write access to the repository. Existing labels with
// the same name get this colour and description; other labels are left alone.

const REPO = 'kimhono97/metro-marble';

const LABELS = JSON.parse(fs.readFileSync(new URL('../.github/labels.json', import.meta.url), 'utf8'));

const dryRun = process.argv.includes('--dry-run');
for (const l of LABELS) {
  const args = ['label', 'create', l.name, '--repo', REPO, '--color', l.color, '--description', l.description, '--force'];
  if (dryRun) {
    console.log(`gh ${args.map((a) => (/\s/.test(a) ? JSON.stringify(a) : a)).join(' ')}`);
    continue;
  }
  execFileSync('gh', args, { stdio: 'inherit' });
  console.log(`label ok: ${l.name}`);
}
