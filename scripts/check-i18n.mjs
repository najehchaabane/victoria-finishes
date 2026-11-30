// Compares i18n/en.ts and i18n/fr.ts.
//   node scripts/check-i18n.mjs
// Reports: keys missing on either side, list-length differences, and French values
// identical to English (often a missed translation). Exits with code 1 on any problem.
// Needs Node 22.18+ (runs the .ts files directly).

import { en } from '../i18n/en.ts';
import { fr } from '../i18n/fr.ts';

// Values that are intentionally the same in both languages (brand names, words spelled the same).
const SAME_ON_PURPOSE = new Set([
  'nav.switchToEnglish', // language names are written in their own language
  'nav.switchToFrench',
  'showroom.message', // "Message" is the same word in French
  'gallery.filters.Commercial', // same word in French
  'vinyl.subProducts.wood.tagline', // Bodaq series names: Long, Origin, Standard, Premium
  'waterproof.benefits.5', // "Durable" is the same word in French
  'decking.benefits.5',
]);

const flatten = (value, path = '', out = new Map()) => {
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) flatten(child, path ? `${path}.${key}` : key, out);
    if (Array.isArray(value)) out.set(`${path}.length`, value.length);
  } else {
    out.set(path, value);
  }
  return out;
};

const enFlat = flatten(en);
const frFlat = flatten(fr);
const problems = [];

for (const [key, value] of enFlat) {
  if (!frFlat.has(key)) problems.push(`Missing in FR: ${key}`);
  else if (key.endsWith('.length') && frFlat.get(key) !== value)
    problems.push(`List length differs: ${key.slice(0, -7)} (EN ${value}, FR ${frFlat.get(key)})`);
  else if (typeof value === 'string' && value === frFlat.get(key) && !SAME_ON_PURPOSE.has(key))
    problems.push(`Same as English (not translated?): ${key} = "${value}"`);
}
for (const key of frFlat.keys()) {
  if (!enFlat.has(key)) problems.push(`Extra key in FR (not in EN): ${key}`);
}

const total = [...enFlat.keys()].filter((k) => !k.endsWith('.length')).length;
if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s) in ${total} texts.`);
  process.exit(1);
}
console.log(`i18n OK: ${total} texts, every English key has a French translation.`);
