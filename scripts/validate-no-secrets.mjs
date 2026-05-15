import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const ignoredDirs = new Set(['.git', 'node_modules']);
const secretPatterns = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /AIza[0-9A-Za-z_-]{20,}/,
  /GOCSPX-[0-9A-Za-z_-]+/,
  /re_[0-9A-Za-z_-]{20,}/,
  /(?:api[_-]?key|secret|token|password)[ \t]*=[ \t]*['"]?[^\s'"]{12,}/i
];

const blockedNames = [
  '.env',
  'credentials.json',
  'oauth-client.json',
  'google-oauth-token.json'
];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (ignoredDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

const failures = [];
for (const file of walk(root)) {
  const rel = path.relative(root, file);
  const base = path.basename(file);
  if (blockedNames.includes(base) && base !== '.env.example') {
    failures.push(`${rel}: ficheiro sensivel não deve existir no repo`);
    continue;
  }
  if (!/\.(md|json|js|mjs|txt|example|yml|yaml)$/i.test(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const pattern of secretPatterns) {
    if (pattern.test(text)) {
      failures.push(`${rel}: possível segredo encontrado`);
      break;
    }
  }
}

if (failures.length) {
  console.error('Validação de segredos falhou:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('OK: nenhum segredo óbvio encontrado.');
