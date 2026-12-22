import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const CHECK_ONLY = process.argv.includes('--check');
const DATA_PATH = resolve('src/data/cv.json');
const DOCS_DIR = resolve('docs');

const data = JSON.parse(readFileSync(DATA_PATH, 'utf8'));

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
    lines.push(`### ${exp.role} | ${exp.company} (${isIt ? 'Cliente' : 'Client'}: ${exp.client})`);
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
  { path: resolve(DOCS_DIR, 'architecture-stack.md'), content: renderArchitectureMarkdown(data.en) }
];

mkdirSync(DOCS_DIR, { recursive: true });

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
