import { renderIcon } from './icons.js';
import { getLocaleData } from './state.js';
import { escapeHtml } from './utils.js';

const LINKEDIN_SVG = '<svg class="w-3 h-3 shrink-0 text-poster-teal-text" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>';
const GITHUB_SVG = '<svg class="w-3 h-3 shrink-0 text-poster-teal-text" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';

function renderSectionHeading(label, dotColorClass = 'bg-poster-teal') {
  return `
    <div class="flex items-center gap-2 border-b border-poster-line pb-1 mb-1.5">
      <span class="w-2 h-2 rounded-sm ${dotColorClass} shrink-0"></span>
      <h2 class="font-heading text-[10px] font-bold uppercase tracking-wider text-poster-charcoal">
        ${escapeHtml(label)}
      </h2>
    </div>
  `;
}

/**
 * Renders an executive, balanced 2-page Swiss/Bauhaus editorial A4 ATS CV
 * strictly from src/data/cv.json (selectable text, clickable links, zero hardcoding).
 */
export function renderPrintView() {
  const data = getLocaleData();
  const container = document.getElementById('print-view');
  if (!data || !container) return;

  const c = data.contact;
  const primaryExps = data.experiences.slice(0, 2);
  const earlierExps = data.experiences.slice(2);
  const clientLabel = data.ui.labelClient.charAt(0) + data.ui.labelClient.slice(1).toLowerCase();

  container.innerHTML = `
    <div class="font-body text-poster-charcoal text-[9.5px] leading-[1.42]">
      <!-- ================= PAGE 1 ================= -->
      <div class="space-y-4">
        <!-- Top Bauhaus Accent Strip -->
        <div class="flex h-1.5 w-full rounded-full overflow-hidden">
          <div class="w-1/2 bg-poster-teal"></div>
          <div class="w-1/3 bg-poster-coral-hover"></div>
          <div class="w-1/6 bg-poster-yellow"></div>
        </div>

        <!-- Editorial Header -->
        <header class="flex items-start justify-between gap-4 pb-3 border-b border-poster-line">
          <div class="space-y-1.5 flex-1">
            <div class="flex flex-wrap items-center gap-2.5">
              <h1 class="font-display text-[26px] font-extrabold tracking-tight leading-none text-poster-charcoal">
                ${escapeHtml(c.name)}
              </h1>
              <span class="font-mono text-[9px] font-bold px-2 py-0.5 rounded-md bg-poster-coral-hover text-white">
                @${escapeHtml(c.nickname)}
              </span>
            </div>
            <p class="font-heading text-[12.5px] font-bold text-poster-teal-text tracking-tight">
              ${escapeHtml(c.role)}
            </p>
            <div class="grid grid-cols-2 gap-x-5 gap-y-1 pt-1 text-[8.8px] text-poster-muted">
              <a href="mailto:${escapeHtml(c.email)}" class="flex items-center gap-1.5 font-medium text-poster-charcoal">
                ${renderIcon('mail', 'w-3 h-3 shrink-0 text-poster-teal-text')}
                <span>${escapeHtml(c.email)}</span>
              </a>
              <a href="${escapeHtml(c.linkedin)}" class="flex items-center gap-1.5 font-medium text-poster-charcoal">
                ${LINKEDIN_SVG}
                <span>${escapeHtml(c.linkedinDisplay)}</span>
              </a>
              <a href="${escapeHtml(c.github)}" class="flex items-center gap-1.5 font-medium text-poster-charcoal">
                ${GITHUB_SVG}
                <span>${escapeHtml(c.githubDisplay)}</span>
              </a>
              <a href="${escapeHtml(c.website)}" class="flex items-center gap-1.5 font-medium text-poster-charcoal">
                ${renderIcon('externalLink', 'w-3 h-3 shrink-0 text-poster-teal-text')}
                <span>${escapeHtml(c.websiteDisplay)}</span>
              </a>
            </div>
          </div>

          <!-- Framed QR Card -->
          <div class="shrink-0 flex flex-col items-center p-2 rounded-xl bg-poster-cream border border-poster-line">
            <img src="./assets/qr-code.svg" alt="QR Code ${escapeHtml(c.websiteDisplay)}" class="w-16 h-16 object-contain rounded bg-white p-0.5 border border-poster-line">
            <span class="font-mono text-[7px] font-bold uppercase tracking-wider text-poster-coral-text mt-1">
              ${escapeHtml(data.ui.qrTag)}
            </span>
          </div>
        </header>

        <!-- Executive Summary -->
        <section class="p-3.5 rounded-xl bg-poster-cream border border-poster-line border-l-4 border-l-poster-teal space-y-1">
          <h2 class="font-heading text-[9.5px] font-bold uppercase tracking-wider text-poster-teal-text">
            ${escapeHtml(data.ui.printSummaryTitle)}
          </h2>
          <p class="text-[9.5px] leading-[1.5] text-poster-charcoal">
            ${escapeHtml(data.summaries.executive)}
          </p>
        </section>

        <!-- Primary Experience (Alten/Sisal & Magma/WBA) -->
        <section class="space-y-3.5 pt-1">
          ${renderSectionHeading(data.ui.printExperienceTitle, 'bg-poster-coral-hover')}
          ${primaryExps.map((exp, idx) => `
            <article class="p-4 rounded-xl bg-white border ${idx === 0 ? 'border-poster-coral/40' : 'border-poster-line'} space-y-2.5 page-break-avoid">
              <div class="flex items-start justify-between gap-3 border-b border-poster-line pb-2">
                <div class="space-y-0.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="font-heading text-[12px] font-bold text-poster-charcoal">${escapeHtml(exp.role)}</h3>
                    <span class="font-mono text-[8.5px] font-bold px-1.5 py-0.5 rounded bg-poster-cream border border-poster-line text-poster-charcoal">
                      ${escapeHtml(exp.company)}
                    </span>
                  </div>
                  <p class="text-[8.8px] text-poster-muted">
                    <strong class="text-poster-coral-text">${escapeHtml(clientLabel)}:</strong> ${escapeHtml(exp.client)}
                    &nbsp;·&nbsp; ${escapeHtml(exp.location)}
                    &nbsp;·&nbsp; <span class="font-mono">${escapeHtml(exp.scale)}</span>
                  </p>
                </div>
                <span class="font-mono text-[8.5px] font-bold px-2 py-0.5 rounded-md ${idx === 0 ? 'bg-poster-coral-light text-poster-coral-text border border-poster-coral/30' : 'bg-poster-cream text-poster-charcoal border border-poster-line'} shrink-0">
                  ${escapeHtml(exp.period)}
                </span>
              </div>

              <p class="text-[9.2px] text-poster-charcoal leading-[1.45]">${escapeHtml(exp.narrative)}</p>

              <ul class="space-y-1 text-[8.9px] text-poster-charcoal pl-3.5 list-disc">
                ${exp.responsibilities.map((resp) => `
                  <li class="leading-[1.4]">
                    <strong class="text-poster-charcoal">${escapeHtml(resp.title)}:</strong> ${escapeHtml(resp.description)}
                  </li>
                `).join('')}
              </ul>

              ${exp.quantifiableResults.length > 0 ? `
                <div class="p-2.5 rounded-lg bg-poster-coral-light/60 border-l-3 border-l-poster-coral-text space-y-0.5">
                  <span class="font-mono text-[7.8px] font-bold uppercase tracking-wider text-poster-coral-text block">
                    ${escapeHtml(data.ui.labelMetrics)}
                  </span>
                  ${exp.quantifiableResults.map((result) => `
                    <p class="text-[8.8px] font-semibold text-poster-charcoal flex items-start gap-1.5 leading-[1.35]">
                      <span class="text-poster-coral-text font-bold shrink-0">▸</span>
                      <span>${escapeHtml(result)}</span>
                    </p>
                  `).join('')}
                </div>
              ` : ''}
            </article>
          `).join('')}
        </section>

        <!-- Page 1 Footer -->
        <div class="pt-1 flex items-center justify-between text-[7.8px] font-mono text-poster-muted border-t border-poster-line">
          <span>${escapeHtml(c.name)} (@${escapeHtml(c.nickname)}) · ${escapeHtml(c.role)}</span>
          <span>1 / 2</span>
        </div>
      </div>

      <!-- ================= PAGE 2 ================= -->
      <div class="print-page-break space-y-2.5">
        <!-- Mini Running Header -->
        <div class="flex items-center justify-between pb-1.5 border-b border-poster-line">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-sm bg-poster-teal"></span>
            <span class="font-heading text-[10.5px] font-bold text-poster-charcoal">${escapeHtml(c.name)}</span>
            <span class="font-mono text-[8px] text-poster-muted">· ${escapeHtml(c.role)}</span>
          </div>
          <span class="font-mono text-[8px] font-bold text-poster-coral-text">${escapeHtml(c.websiteDisplay)}</span>
        </div>

        <!-- Earlier Experience (Side-by-Side) -->
        <section class="page-break-avoid">
          ${renderSectionHeading(data.ui.printEarlierExpTitle, 'bg-poster-yellow-dark')}
          <div class="grid grid-cols-2 gap-2.5">
            ${earlierExps.map((exp) => `
              <article class="p-2.5 rounded-xl bg-white border border-poster-line space-y-1">
                <div class="flex items-start justify-between gap-2 border-b border-poster-line pb-1">
                  <div>
                    <h3 class="font-heading text-[9.5px] font-bold text-poster-charcoal leading-tight">${escapeHtml(exp.role)}</h3>
                    <p class="text-[8px] font-semibold text-poster-teal-text">${escapeHtml(exp.company)}</p>
                  </div>
                  <span class="font-mono text-[7.5px] font-bold px-1.5 py-0.5 rounded bg-poster-cream border border-poster-line text-poster-muted shrink-0">
                    ${escapeHtml(exp.period)}
                  </span>
                </div>
                <p class="text-[7.9px] text-poster-muted">
                  <strong class="text-poster-charcoal">${escapeHtml(clientLabel)}:</strong> ${escapeHtml(exp.client)}
                </p>
                <p class="text-[8.1px] text-poster-charcoal leading-[1.35]">${escapeHtml(exp.narrative)}</p>
                <ul class="space-y-0.5 text-[7.9px] text-poster-charcoal pl-3 list-disc leading-[1.32]">
                  ${exp.responsibilities.map((resp) => `<li><strong>${escapeHtml(resp.title)}:</strong> ${escapeHtml(resp.description)}</li>`).join('')}
                </ul>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- Technical Skills Matrix (Balanced 2-col with full-width 7th card) -->
        <section class="page-break-avoid">
          ${renderSectionHeading(data.ui.printSkillsTitle, 'bg-poster-teal')}
          <div class="grid grid-cols-2 gap-2">
            ${data.ui.skillCategories.map((cat, idx) => `
              <div class="p-2 rounded-xl bg-white border border-poster-line space-y-0.5 ${idx === data.ui.skillCategories.length - 1 && data.ui.skillCategories.length % 2 === 1 ? 'col-span-2' : ''}">
                <h3 class="flex items-center gap-1.5 font-heading text-[8.6px] font-bold text-poster-teal-text">
                  ${renderIcon(cat.icon, 'w-3 h-3 shrink-0')}
                  <span>${escapeHtml(cat.title)}</span>
                </h3>
                <p class="font-mono text-[7.7px] leading-[1.38] text-poster-charcoal">
                  ${escapeHtml(cat.items)}
                </p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Key Production Troubleshooting (STAR Stories) -->
        <section class="page-break-avoid">
          ${renderSectionHeading(data.ui.printStarTitle, 'bg-poster-coral-hover')}
          <div class="grid grid-cols-2 gap-2.5">
            ${data.starStories.map((story) => `
              <article class="p-2.5 rounded-xl bg-white border border-poster-line space-y-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-mono text-[7.3px] font-bold px-1.5 py-0.5 rounded bg-poster-coral-hover text-white">
                    ${escapeHtml(story.code)}
                  </span>
                  <h3 class="font-heading text-[9px] font-bold text-poster-charcoal leading-tight">
                    ${escapeHtml(story.title)}
                  </h3>
                </div>
                <p class="font-mono text-[7.4px] text-poster-muted">${escapeHtml(story.badge)}</p>
                <p class="text-[8px] text-poster-charcoal leading-[1.35]">
                  <strong>${escapeHtml(data.ui.xrayAction)}:</strong> ${escapeHtml(story.action)}
                </p>
                <p class="text-[8px] text-poster-charcoal leading-[1.35] pt-1 border-t border-poster-line">
                  <strong class="text-poster-teal-text">${escapeHtml(data.ui.xrayResult)}:</strong> ${escapeHtml(story.result)}
                </p>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- Personal Projects, Homelab & Open Source (compact 2x2 grid) -->
        <section class="page-break-avoid">
          ${renderSectionHeading(data.ui.printProjectsTitle, 'bg-poster-teal')}
          <div class="grid grid-cols-2 gap-2">
            ${data.homelab.map((project) => `
              <article class="p-2 rounded-xl bg-white border border-poster-line space-y-0.5">
                <div class="flex items-start justify-between gap-1.5">
                  <h3 class="font-heading text-[8.6px] font-bold text-poster-charcoal leading-tight">
                    ${escapeHtml(project.title)}
                  </h3>
                  ${project.repoDisplay ? `
                    <a href="${escapeHtml(project.repo)}" class="font-mono text-[6.8px] font-bold text-poster-coral-text shrink-0">
                      GitHub ↗
                    </a>
                  ` : ''}
                </div>
                <p class="font-mono text-[6.9px] text-poster-muted">${escapeHtml(project.category)}</p>
                <p class="text-[7.5px] text-poster-charcoal leading-[1.3]">${escapeHtml(project.description)}</p>
                <ul class="space-y-0.5 text-[7.3px] text-poster-charcoal pl-3 list-disc leading-[1.28]">
                  ${project.highlights.map((hl) => `<li>${escapeHtml(hl)}</li>`).join('')}
                </ul>
              </article>
            `).join('')}
          </div>
        </section>

        <!-- Education & Languages Warm Footer Band -->
        <section class="page-break-avoid p-3 rounded-xl bg-poster-cream border border-poster-line grid grid-cols-12 gap-3">
          <div class="col-span-5 space-y-0.5 border-r border-poster-line pr-3">
            <h2 class="font-heading text-[8.5px] font-bold uppercase tracking-wider text-poster-teal-text">
              ${escapeHtml(data.ui.printEducationLabel)}
            </h2>
            ${data.education.map((edu) => `
              <div class="space-y-0.5">
                <p class="font-heading text-[9px] font-bold text-poster-charcoal">${escapeHtml(edu.degree)}</p>
                <p class="text-[8px] text-poster-muted">${escapeHtml(edu.institution)} · <span class="font-mono font-bold text-poster-coral-text">${escapeHtml(edu.period)}</span></p>
                ${edu.description ? `<p class="text-[7.7px] text-poster-muted leading-[1.32]">${escapeHtml(edu.description)}</p>` : ''}
              </div>
            `).join('')}
          </div>
          <div class="col-span-7 space-y-0.5">
            <h2 class="font-heading text-[8.5px] font-bold uppercase tracking-wider text-poster-teal-text">
              ${escapeHtml(data.ui.printLanguagesLabel)}
            </h2>
            <div class="space-y-0.5">
              ${data.languages.map((lang) => `
                <p class="text-[8px] text-poster-charcoal leading-[1.35]">
                  <strong>${escapeHtml(lang.language)}:</strong>
                  <span class="font-semibold text-poster-teal-text">${escapeHtml(lang.level)}</span>
                  ${lang.detail !== lang.level ? ` — <span class="text-poster-muted">${escapeHtml(lang.detail)}</span>` : ''}
                </p>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Page 2 Footer -->
        <div class="pt-1 flex items-center justify-between text-[7.6px] font-mono text-poster-muted border-t border-poster-line">
          <span>${escapeHtml(c.websiteDisplay)} · ${escapeHtml(data.ui.footerHosted)}</span>
          <span>2 / 2</span>
        </div>
      </div>
    </div>
  `;
}
