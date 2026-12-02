// Asserts on the built Files page. Run after `npm run build`:
//   node scripts/check-files-page.mjs absent    (friendsPack is null)
//   node scripts/check-files-page.mjs present   (friendsPack is set)
import { readFileSync } from 'node:fs';

const mode = process.argv[2] ?? 'absent';
if (!['absent', 'present'].includes(mode)) {
  console.error('usage: check-files-page.mjs absent|present');
  process.exit(2);
}
const html = readFileSync(new URL('../dist/files/index.html', import.meta.url), 'utf8');
const failures = [];
const link = html.includes('/files/private/');
if (mode === 'present') {
  for (const text of [
    '/files/private/friends-pack.zip',
    'Friends pack',
    'My full tool set for friends. It needs the sign-in I gave you.',
    'Download friends pack',
    'bash HelixBoot-Install.sh friends-pack',
  ]) if (!html.includes(text)) failures.push(`missing: ${text}`);
} else if (link || html.includes('Friends pack')) {
  failures.push('friends pack card present but friendsPack is null');
}
for (const banned of ['Lazarus', 'Passware', 'R-Studio', 'byo']) {
  if (html.includes(banned)) failures.push(`forbidden string: ${banned}`);
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`files page ok (${mode})`);
