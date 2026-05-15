import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('Uso: node scripts/validate-manifest.mjs <manifest.json>');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const required = [
  'automation',
  'created_at',
  'owner',
  'source',
  'tooling',
  'validation',
  'risks'
];

const failures = [];
for (const key of required) {
  if (!(key in data)) failures.push(`campo obrigatório em falta: ${key}`);
}

if (!data.validation || !['publish', 'review', 'block'].includes(data.validation.decision)) {
  failures.push('validation.decision deve ser publish, review ou block');
}

if (!data.owner || /nome da pessoa/i.test(data.owner)) {
  failures.push('owner deve ser preenchido antes de usar num projeto real');
}

if (failures.length) {
  console.error('Validação de manifest falhou:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('OK: manifest tem estrutura mínima.');
