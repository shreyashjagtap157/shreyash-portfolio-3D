// Content and privacy audit. Fails (exit 1) if public content contains prohibited data or placeholders.
// Run: npm run audit   (also runs before build via "prebuild")
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SCRIPT_DIR, '..', 'src');
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  statSync(p).isDirectory() ? walk(p) : ['.js', '.jsx', '.css', '.html'].includes(extname(p)) && files.push(p);
});
walk(ROOT);

const RULES = [
  { name: 'phone number', re: /(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/ },
  { name: 'gaming handle', re: /shocked_warrior/i },
  { name: 'personal story (excluded)', re: /(?<![-\w])Aria(?![-\w])|Earth[–-]Aria/ },
  { name: 'unemployment / career-gap wording', re: /unemployed|job search|career gap/i },
  { name: 'unverified metric "70+"', re: /70\+/ },
  { name: 'placeholder text', re: /lorem ipsum|TODO|FIXME|replace this|to be confirmed|placeholder/i },
  { name: 'street-level address', re: /Sasane|Hadapsar|Kohinoor|Iris Park|422028/i },
  { name: 'proficiency rating', re: /\b(expert|senior)\b|\badvanced\b(?!\s+Computing)/i },
  { name: 'production claim', re: /production[- ]ready|production[- ]qualified/i },
  { name: 'unverified profile (HackerRank/Rootcode)', re: /hackerrank|rootcode/i },
];

// Phrases that are allowed to contain a flagged word because they are negations or limits.
const ALLOWED = [/not production/i, /not a production/i, /Not production-validated/i, /production claim/i, /production readiness/i, /no production/i, /does not claim/i, /not claimed/i, /not published/i, /Production qualification is not claimed/i];

let failures = 0;
for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const r of RULES) {
      if (!r.re.test(line)) continue;
      if (r.name.startsWith('production') && ALLOWED.some((a) => a.test(line))) continue;
      if (r.name.startsWith('proficiency') && /no proficiency|without proficiency|not .*proficiency/i.test(line)) continue;
      // Test files and the audit script itself are not public content.
      console.error(`AUDIT ${r.name}: ${f.replace(ROOT, 'src/')}:${i + 1}: ${line.trim().slice(0, 120)}`);
      failures++;
    }
  });
}

if (failures) {
  console.error(`\nContent audit failed with ${failures} finding(s).`);
  process.exit(1);
}
console.log(`Content audit passed: ${files.length} files checked, no prohibited content.`);
