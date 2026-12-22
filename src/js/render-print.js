import { getLocaleData } from './state.js';
import { escapeHtml } from './utils.js';

/**
 * Renders the printable A4 ATS-friendly resume strictly from cv.json.
 * Designed to fit cleanly across two A4 pages with zero hardcoded data.
 */
export function renderPrintView() {
  const data = getLocaleData();
  const container = document.getElementById('print-view');
  if (!data || !container) return;

  const c = data.contact;

  container.innerHTML = `
    <div class="space-y-2.5 text-[9.2px] leading-snug text-black">
      <header class="border-b-2 border-black pb-2 flex justify-between items-start gap-4">
        <div class="space-y-0.5">
          <h1 class="text-xl font-black uppercase tracking-tight text-black">${escapeHtml(c.name)}</h1>
          <p class="text-xs font-bold text-gray-800">${escapeHtml(c.role)}</p>
          <p class="text-[9.5px] text-gray-700">
            Email: ${escapeHtml(c.email)} &nbsp;|&nbsp; LinkedIn: ${escapeHtml(c.linkedinDisplay)}
          </p>
          <p class="text-[9.5px] text-gray-700">
            GitHub: ${escapeHtml(c.githubDisplay)} &nbsp;|&nbsp; Portfolio: ${escapeHtml(c.websiteDisplay)}
          </p>
        </div>
        <div class="shrink-0 text-center">
          <img src="./assets/qr-code.svg" alt="QR Code ${escapeHtml(c.websiteDisplay)}" class="w-14 h-14 object-contain border border-black p-0.5">
          <span class="text-[8px] font-mono block mt-0.5">${escapeHtml(c.websiteDisplay)}</span>
        </div>
      </header>

      <section class="space-y-1">
        <h2 class="text-[10.5px] font-black uppercase tracking-wider border-b border-gray-400 pb-0.5">
          ${escapeHtml(data.ui.printSummaryTitle)}
        </h2>
        <p class="text-[9.5px] leading-relaxed text-gray-800">${escapeHtml(data.summaries.executive)}</p>
      </section>

      <section class="space-y-2">
        <h2 class="text-[10px] font-black uppercase tracking-wider border-b border-gray-400 pb-0.5">
          ${escapeHtml(data.ui.printExperienceTitle)}
        </h2>
        ${data.experiences.map((exp) => `
          <div class="page-break-avoid space-y-0.5">
            <div class="flex justify-between items-baseline gap-2">
              <h3 class="text-[9.6px] font-bold text-black">
                ${escapeHtml(exp.role)} — <span class="font-normal italic">${escapeHtml(exp.company)} (${escapeHtml(data.ui.labelClient)}: ${escapeHtml(exp.client)})</span>
              </h3>
              <span class="text-[8.6px] font-mono font-bold text-gray-700 shrink-0">${escapeHtml(exp.period)}</span>
            </div>
            <p class="text-[8.6px] text-gray-600">${escapeHtml(exp.location)} · ${escapeHtml(exp.scale)}</p>
            <p class="text-[9px] text-gray-800">${escapeHtml(exp.narrative)}</p>
            ${exp.responsibilities.length > 0 ? `
              <ul class="list-disc pl-4 space-y-0.5 text-[8.8px] text-gray-800">
                ${exp.responsibilities.map((resp) => `<li><strong>${escapeHtml(resp.title)}:</strong> ${escapeHtml(resp.description)}</li>`).join('')}
              </ul>
            ` : ''}
            ${exp.quantifiableResults.length > 0 ? `
              <div class="text-[8.8px] text-black font-semibold pl-2 border-l-2 border-black space-y-0.5">
                ${exp.quantifiableResults.map((result) => `<p>▸ ${escapeHtml(result)}</p>`).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </section>

      <section class="page-break-avoid space-y-1 pt-0.5">
        <h2 class="text-[10px] font-black uppercase tracking-wider border-b border-gray-400 pb-0.5">
          ${escapeHtml(data.ui.printSkillsTitle)}
        </h2>
        <div class="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[8.6px] text-gray-800">
          ${data.ui.skillCategories.map((cat) => `<p><strong>${escapeHtml(cat.title)}:</strong> ${escapeHtml(cat.items)}</p>`).join('')}
        </div>
      </section>

      <section class="page-break-avoid space-y-1 pt-0.5">
        <h2 class="text-[10px] font-black uppercase tracking-wider border-b border-gray-400 pb-0.5">
          ${escapeHtml(data.ui.printProjectsTitle)}
        </h2>
        <div class="space-y-0.5 text-[8.6px] text-gray-800">
          ${data.homelab.map((project) => `
            <p>
              <strong>${escapeHtml(project.title)}${project.repoDisplay ? ` (${escapeHtml(project.repoDisplay)})` : ''}:</strong>
              ${escapeHtml(project.description)}
              ${project.highlights.map((hl) => escapeHtml(hl)).join(' ')}
            </p>
          `).join('')}
        </div>
      </section>

      <section class="page-break-avoid pt-1.5 border-t border-gray-300 space-y-0.5 text-[9.2px] text-gray-800">
        <p>
          <strong>${escapeHtml(data.ui.printEducationLabel)}:</strong>
          ${data.education.map((edu) => `${escapeHtml(edu.degree)} — ${escapeHtml(edu.institution)} (${escapeHtml(edu.period)})`).join(' | ')}
        </p>
        <p>
          <strong>${escapeHtml(data.ui.printLanguagesLabel)}:</strong>
          ${data.languages.map((lang) => `${escapeHtml(lang.language)}: ${escapeHtml(lang.level)} (${escapeHtml(lang.detail)})`).join(' | ')}
        </p>
      </section>
    </div>
  `;
}
