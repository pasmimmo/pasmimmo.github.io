import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const DATA_PATH = resolve('src/data/cv.json');
const INDEX_PATH = resolve('src/index.html');
const REQUIRED_LOCALES = ['en', 'it'];
const REQUIRED_LAYERS = ['L0', 'L1', 'L2'];
const FORBIDDEN_PII_KEYS = new Set(['birthdate', 'birth_date', 'dob', 'phone', 'telephone', 'address', 'street']);
const EN_ITALIAN_LEAKS = [/\bnodi\b/i, /\bCompliance Regolatoria\b/i, /\bNuvoletta\b/i, /\bOMINIO\b/i, /\bScheda [AB]\b/i, /\bTroubleshooting Avanzato\b/i, /\bIngegneria di Piattaforma\b/i];
const IT_ENGLISH_LEAKS = [
  /\bHomelab Infrastructure\b/i,
  /\bRemote Ops\b/i,
  /\bPlatform Ops\b/i,
  /\bPlatform Engineering\b/i,
  /\bArchitecture X-Ray\b/i,
  /\bCORE STACK\b/,
  /\bLoad Testing\b/i,
  /\bSupply Chain, Secrets\b/i,
  /\bDeep Troubleshooting\b/i
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function checkNoForbiddenKeys(obj, path) {
  if (Array.isArray(obj)) {
    obj.forEach((item, index) => checkNoForbiddenKeys(item, `${path}[${index}]`));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      if (FORBIDDEN_PII_KEYS.has(key.toLowerCase())) {
        fail(`Forbidden PII key "${key}" found at ${path}.${key}`);
      }
      checkNoForbiddenKeys(value, `${path}.${key}`);
    }
  }
}

function checkStrings(obj, path, locale) {
  if (typeof obj === 'string') {
    if (obj.includes('`')) {
      fail(`Raw markdown backtick found in ${path}: ${obj}`);
    }
    if (locale === 'en') {
      for (const pattern of EN_ITALIAN_LEAKS) {
        if (pattern.test(obj)) {
          fail(`Possible Italian text leak (${pattern}) in EN locale at ${path}: "${obj}"`);
        }
      }
    } else if (locale === 'it') {
      for (const pattern of IT_ENGLISH_LEAKS) {
        if (pattern.test(obj)) {
          fail(`Possible English text leak (${pattern}) in IT locale at ${path}: "${obj}"`);
        }
      }
    }
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, index) => checkStrings(item, `${path}[${index}]`, locale));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      checkStrings(value, `${path}.${key}`, locale);
    }
  }
}

let data;
try {
  data = JSON.parse(readFileSync(DATA_PATH, 'utf8'));
} catch (error) {
  console.error(`Failed to parse ${DATA_PATH}: ${error.message}`);
  process.exit(1);
}

for (const locale of REQUIRED_LOCALES) {
  if (!data[locale] || typeof data[locale] !== 'object') {
    fail(`Missing required locale object: "${locale}"`);
  }
}

if (errors.length > 0) {
  errors.forEach((err) => console.error(`ERROR: ${err}`));
  process.exit(1);
}

checkNoForbiddenKeys(data, 'cv');
for (const locale of REQUIRED_LOCALES) {
  checkStrings(data[locale], `cv.${locale}`, locale);
}

const en = data.en;
const it = data.it;

// Structural parity checks across EN and IT
const sections = ['contact', 'summaries', 'layers', 'experiences', 'starStories', 'homelab', 'education', 'languages', 'milestones', 'ui'];
for (const section of sections) {
  if (!(section in en) || !(section in it)) {
    fail(`Missing section "${section}" in one or both locales`);
  }
}

// Layers & technology parity
for (const layerCode of REQUIRED_LAYERS) {
  if (!en.layers[layerCode] || !it.layers[layerCode]) {
    fail(`Missing layer "${layerCode}" in one or both locales`);
    continue;
  }
  if (en.layers[layerCode].technologies.length !== it.layers[layerCode].technologies.length) {
    fail(`Layer ${layerCode} technology count mismatch: en=${en.layers[layerCode].technologies.length}, it=${it.layers[layerCode].technologies.length}`);
  }
  if (en.layers[layerCode].metrics.length !== it.layers[layerCode].metrics.length) {
    fail(`Layer ${layerCode} metrics count mismatch: en=${en.layers[layerCode].metrics.length}, it=${it.layers[layerCode].metrics.length}`);
  }
}

// Array ID parity
for (const key of ['experiences', 'starStories', 'homelab']) {
  const enIds = en[key].map((item) => item.id).join(',');
  const itIds = it[key].map((item) => item.id).join(',');
  if (enIds !== itIds) {
    fail(`ID mismatch in "${key}": en=[${enIds}] vs it=[${itIds}]`);
  }
}

for (const key of ['education', 'languages', 'milestones']) {
  if (en[key].length !== it[key].length) {
    fail(`Length mismatch in "${key}": en=${en[key].length}, it=${it[key].length}`);
  }
}

// UI key parity
const enUiKeys = Object.keys(en.ui).sort();
const itUiKeys = Object.keys(it.ui).sort();
const missingInIt = enUiKeys.filter((k) => !itUiKeys.includes(k));
const missingInEn = itUiKeys.filter((k) => !enUiKeys.includes(k));
if (missingInIt.length > 0) fail(`UI keys missing in "it": ${missingInIt.join(', ')}`);
if (missingInEn.length > 0) fail(`UI keys missing in "en": ${missingInEn.join(', ')}`);
if (en.ui.skillCategories.length !== it.ui.skillCategories.length) {
  fail(`ui.skillCategories length mismatch: en=${en.ui.skillCategories.length}, it=${it.ui.skillCategories.length}`);
}

// Ensure no leftover "birthDate" or empty email/urls
for (const locale of REQUIRED_LOCALES) {
  const contact = data[locale].contact;
  for (const field of ['name', 'nickname', 'role', 'email', 'linkedin', 'github', 'website']) {
    if (!contact[field] || String(contact[field]).trim().length === 0) {
      fail(`Empty contact.${field} in locale "${locale}"`);
    }
  }
}

// Validate milestone targetIds exist in experiences or src/index.html
const htmlContent = readFileSync(INDEX_PATH, 'utf8');
const htmlIds = new Set([...htmlContent.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
for (const locale of REQUIRED_LOCALES) {
  const expIds = new Set(data[locale].experiences.map((exp) => exp.id));
  for (const milestone of data[locale].milestones) {
    if (!expIds.has(milestone.targetId) && !htmlIds.has(milestone.targetId)) {
      fail(`Broken milestone targetId "${milestone.targetId}" in locale "${locale}" (not found in experiences or src/index.html)`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  errors.forEach((err) => console.error(`  - ${err}`));
  process.exit(1);
}

console.log('Validation passed: schema, EN/IT parity, PII checks, formatting, and milestone targets are clean.');
