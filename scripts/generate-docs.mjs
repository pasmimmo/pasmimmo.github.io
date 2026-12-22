import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const CHECK_ONLY = process.argv.includes('--check');
const DATA_PATH = resolve('src/data/cv.json');
const DOCS_DIR = resolve('docs');
const OG_SVG_PATH = resolve('src/assets/og-image.svg');

const data = JSON.parse(readFileSync(DATA_PATH, 'utf8'));

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderOgImageSvg(enData) {
  const c = enData.contact;
  const l0 = 'Linux · Java · .NET 8 · ESP32';
  const l1 = 'Docker · ARC · Veracode · SBAI';
  const l2 = 'AKS · OKE · ArgoCD · KEDA';
  const metrics = '4,500+ repos  ·  ~3,000 TPS  ·  -30% compute cost';

  return normalizeLf([
    '<!-- Generated from src/data/cv.json by scripts/generate-docs.mjs. Do not edit manually. -->',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">',
    '  <rect width="1200" height="630" fill="#007c62" />',
    '  <rect x="48" y="44" width="1104" height="542" rx="32" fill="#fbf7ee" />',
    '  <rect x="48" y="180" width="14" height="90" rx="4" fill="#ffd152" />',
    '  <rect x="48" y="360" width="14" height="110" rx="4" fill="#ffd152" />',
    '  <rect x="1138" y="250" width="14" height="90" rx="4" fill="#ffd152" />',
    '  <circle cx="122" cy="128" r="7" fill="#e2513a" />',
    '  <text x="144" y="135" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" font-weight="700" fill="#55504b" letter-spacing="2">INTERACTIVE PORTFOLIO &amp; ATS CV</text>',
    `  <text x="112" y="248" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="76" font-weight="900" fill="#181615" letter-spacing="-2">${escapeXml(c.name)}</text>`,
    '  <rect x="112" y="274" width="232" height="50" rx="12" fill="#c93f2a" />',
    `  <text x="228" y="307" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="26" font-weight="800" fill="#ffffff">@${escapeXml(c.nickname)}</text>`,
    `  <text x="368" y="308" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="30" font-weight="700" fill="#181615">${escapeXml(c.role)}</text>`,
    '  <line x1="112" y1="364" x2="1088" y2="364" stroke="#e4dccd" stroke-width="2" />',
    '  <rect x="112" y="396" width="308" height="106" rx="18" fill="#ffffff" stroke="#e4dccd" stroke-width="2" />',
    '  <rect x="112" y="396" width="10" height="106" rx="5" fill="#007c62" />',
    `  <text x="142" y="434" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" font-weight="800" fill="#00644f">${escapeXml(enData.layers.L0.name.toUpperCase())}</text>`,
    `  <text x="142" y="468" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="17" font-weight="600" fill="#181615">${escapeXml(l0)}</text>`,
    '  <rect x="446" y="396" width="308" height="106" rx="18" fill="#ffffff" stroke="#e4dccd" stroke-width="2" />',
    '  <rect x="446" y="396" width="10" height="106" rx="5" fill="#e2513a" />',
    `  <text x="476" y="434" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" font-weight="800" fill="#b83722">${escapeXml(enData.layers.L1.name.toUpperCase())}</text>`,
    `  <text x="476" y="468" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="17" font-weight="600" fill="#181615">${escapeXml(l1)}</text>`,
    '  <rect x="780" y="396" width="308" height="106" rx="18" fill="#ffffff" stroke="#e4dccd" stroke-width="2" />',
    '  <rect x="780" y="396" width="10" height="106" rx="5" fill="#ffd152" />',
    `  <text x="810" y="434" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" font-weight="800" fill="#855a00">${escapeXml(enData.layers.L2.name.toUpperCase())}</text>`,
    `  <text x="810" y="468" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="17" font-weight="600" fill="#181615">${escapeXml(l2)}</text>`,
    `  <text x="112" y="550" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" font-weight="700" fill="#55504b">${escapeXml(metrics)}</text>`,
    `  <text x="1088" y="550" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="22" font-weight="800" fill="#b83722">${escapeXml(c.websiteDisplay)}</text>`,
    '</svg>',
    ''
  ].join('\n'));
}

function normalizeLf(content) {
  return content.replace(/\r\n/g, '\n');
}

function renderCvMarkdown(localeData, locale) {
  const isIt = locale === 'it';
  const c = localeData.contact;
  const lines = [];

  lines.push(`<!-- Generated from src/data/cv.json by scripts/generate-docs.mjs. Do not edit manually. -->`);
  lines.push('');
  lines.push(`# ${c.name} (@${c.nickname})`);
  lines.push(`**${c.role}**  `);
  lines.push(`Email: [${c.email}](mailto:${c.email}) | LinkedIn: [${c.linkedinDisplay}](${c.linkedin}) | GitHub: [${c.githubDisplay}](${c.github}) | Portfolio: [${c.websiteDisplay}](${c.website})`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`## ${isIt ? 'Profilo Professionale' : 'Professional Summary'}`);
  lines.push('');
  lines.push(localeData.summaries.executive);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`## ${isIt ? 'Esperienza Professionale' : 'Professional Experience'}`);
  lines.push('');

  for (const exp of localeData.experiences) {
    lines.push(`### ${exp.role} | ${exp.company} · ${isIt ? 'Cliente' : 'Client'}: ${exp.client}`);
    lines.push(`*${exp.period} | ${exp.location} | ${exp.scale}*`);
    lines.push('');
    lines.push(exp.narrative);
    lines.push('');
    for (const resp of exp.responsibilities) {
      lines.push(`- **${resp.title}:** ${resp.description}`);
    }
    if (exp.quantifiableResults.length > 0) {
      lines.push('');
      lines.push(`**${isIt ? 'Impatto Misurato' : 'Measured Impact'}:**`);
      for (const result of exp.quantifiableResults) {
        lines.push(`- ${result}`);
      }
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('');
  lines.push(`## ${isIt ? 'Competenze Tecniche' : 'Technical Skills'}`);
  lines.push('');
  for (const cat of localeData.ui.skillCategories) {
    lines.push(`- **${cat.title}:** ${cat.items}`);
  }
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push(`## ${isIt ? 'Progetti Personali, Homelab & IoT' : 'Personal Projects, Homelab & IoT'}`);
  lines.push('');
  for (const project of localeData.homelab) {
    const repoSuffix = project.repo ? ` — [${project.repoDisplay}](${project.repo})` : '';
    lines.push(`### ${project.title}${repoSuffix}`);
    lines.push(project.description);
    lines.push('');
    for (const highlight of project.highlights) {
      lines.push(`- ${highlight}`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('');
  lines.push(`## ${isIt ? 'Formazione & Lingue' : 'Education & Languages'}`);
  lines.push('');
  for (const edu of localeData.education) {
    lines.push(`- **${edu.degree}** — ${edu.institution} (${edu.period})`);
  }
  for (const lang of localeData.languages) {
    lines.push(`- **${lang.language}:** ${lang.level} — ${lang.detail}`);
  }
  lines.push('');

  return normalizeLf(lines.join('\n'));
}

function renderArchitectureMarkdown(enData) {
  const lines = [];
  lines.push('<!-- Generated from src/data/cv.json by scripts/generate-docs.mjs. Do not edit manually. -->');
  lines.push('');
  lines.push('# 3-Layer Architecture Stack Specification');
  lines.push('');
  lines.push(`Technical breakdown of **${enData.contact.name}** (\`@${enData.contact.nickname}\`) across three abstraction layers.`);
  lines.push('');
  lines.push('See also: [Repository README](../README.md) · [English ATS CV](cv-en.md) · [Italian ATS CV](cv-it.md)');
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Overview');
  lines.push('');
  lines.push('```text');
  lines.push('  +-------------------------------------------------------------------+');
  lines.push('  | L2 · Cloud    | Cloud, Orchestration & Distributed Data           |');
  lines.push('  |               | AKS, OKE, ArgoCD, KEDA, Cosmos DB, Service Bus    |');
  lines.push('  +-------------------------------------------------------------------+');
  lines.push('  | L1 · Platform | Containers, CI/CD, AppSec & Quality               |');
  lines.push('  |               | Docker, Proxmox VE, ARC, SonarQube, Veracode      |');
  lines.push('  +-------------------------------------------------------------------+');
  lines.push('  | L0 · Core     | Bare-Metal, OS & Core Runtimes                    |');
  lines.push('  |               | Linux Kernel, Java/Spring, .NET 8, ESPHome, NFS   |');
  lines.push('  +-------------------------------------------------------------------+');
  lines.push('```');
  lines.push('');

  for (const code of ['L0', 'L1', 'L2']) {
    const layer = enData.layers[code];
    lines.push('---');
    lines.push('');
    lines.push(`## ${layer.name} — ${layer.subtitle}`);
    lines.push('');
    lines.push(layer.concept);
    lines.push('');
    lines.push('### Key Metrics');
    for (const metric of layer.metrics) {
      lines.push(`- ${metric}`);
    }
    lines.push('');
    lines.push('### Technologies');
    lines.push('');
    lines.push('| Technology | Scope | Context | Technical Impact |');
    lines.push('| --- | --- | --- | --- |');
    for (const tech of layer.technologies) {
      lines.push(`| **${tech.name}** | ${tech.scope} | ${tech.context} | ${tech.value} |`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('');
  lines.push('## Troubleshooting & STAR Cases');
  lines.push('');
  for (const story of enData.starStories) {
    lines.push(`### ${story.code}: ${story.title}`);
    lines.push(`*${story.badge}*`);
    lines.push('');
    lines.push(`- **Situation:** ${story.situation}`);
    lines.push(`- **Task:** ${story.task}`);
    lines.push(`- **Action:** ${story.action}`);
    lines.push(`- **Result:** ${story.result}`);
    lines.push('');
  }

  return normalizeLf(lines.join('\n'));
}

const targets = [
  { path: resolve(DOCS_DIR, 'cv-en.md'), content: renderCvMarkdown(data.en, 'en') },
  { path: resolve(DOCS_DIR, 'cv-it.md'), content: renderCvMarkdown(data.it, 'it') },
  { path: resolve(DOCS_DIR, 'architecture-stack.md'), content: renderArchitectureMarkdown(data.en) },
  { path: OG_SVG_PATH, content: renderOgImageSvg(data.en) }
];

mkdirSync(DOCS_DIR, { recursive: true });
mkdirSync(resolve('src/assets'), { recursive: true });

if (CHECK_ONLY) {
  let drifted = false;
  for (const target of targets) {
    if (!existsSync(target.path)) {
      console.error(`MISSING: ${target.path} (run "npm run docs:generate")`);
      drifted = true;
      continue;
    }
    const current = normalizeLf(readFileSync(target.path, 'utf8'));
    if (current !== target.content) {
      console.error(`DRIFT: ${target.path} is out of sync with src/data/cv.json (run "npm run docs:generate")`);
      drifted = true;
    }
  }
  if (drifted) process.exit(1);
  console.log('Docs check passed: all generated Markdown files match src/data/cv.json.');
} else {
  for (const target of targets) {
    writeFileSync(target.path, target.content, 'utf8');
    console.log(`Generated ${target.path}`);
  }
}
