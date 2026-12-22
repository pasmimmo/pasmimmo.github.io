import { renderIcon } from './icons.js';
import { getLocaleData, state } from './state.js';
import { escapeHtml, safeUrl } from './utils.js';

/**
 * Renders the Classic CV view (milestones, contact, skills, summary, education, experiences).
 */
export function renderClassicView() {
  const data = getLocaleData();
  if (!data) return;

  const milestonesTitle = document.getElementById('classic-milestones-title');
  const milestonesSub = document.getElementById('classic-milestones-sub');
  const milestonesGrid = document.getElementById('classic-milestones-grid');

  if (milestonesTitle) milestonesTitle.textContent = data.ui.milestonesHeading;
  if (milestonesSub) milestonesSub.textContent = data.ui.milestonesSub;
  if (milestonesGrid) {
    milestonesGrid.innerHTML = data.milestones.map((m) => `
      <button type="button" data-jump-target="${escapeHtml(m.targetId)}" class="evo-pill text-left p-3 rounded-xl bg-poster-cream border border-poster-line hover:border-poster-coral transition-all space-y-1">
        <span class="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-poster-coral-text">
          ${renderIcon(m.icon, 'w-3.5 h-3.5 shrink-0')}
          <span>${escapeHtml(m.badge)}</span>
        </span>
        <span class="block text-xs font-bold font-heading text-poster-charcoal leading-tight">${escapeHtml(m.title)}</span>
        <span class="block text-[11px] text-poster-muted">${escapeHtml(m.subtitle)}</span>
        <span class="block text-[10px] font-mono text-poster-muted/90">${escapeHtml(m.year)}</span>
      </button>
    `).join('');
  }

  // Contact info
  const contactTitle = document.getElementById('classic-contact-title');
  const emailEl = document.getElementById('classic-contact-email');
  const linkedinEl = document.getElementById('classic-contact-linkedin');
  const githubEl = document.getElementById('classic-contact-github');
  const qrTag = document.getElementById('classic-qr-tag');
  const qrText = document.getElementById('classic-qr-text');

  if (contactTitle) contactTitle.textContent = data.ui.titleContact;
  if (emailEl) {
    emailEl.textContent = data.contact.email;
    emailEl.setAttribute('href', `mailto:${data.contact.email}`);
  }
  if (linkedinEl) {
    linkedinEl.textContent = data.contact.linkedinDisplay;
    linkedinEl.setAttribute('href', data.contact.linkedin);
  }
  if (githubEl) {
    githubEl.textContent = data.contact.githubDisplay;
    githubEl.setAttribute('href', data.contact.github);
  }
  if (qrTag) qrTag.textContent = data.ui.qrTag;
  if (qrText) qrText.textContent = data.ui.qrText;

  // Categorized skills matrix
  const skillsTitle = document.getElementById('classic-skills-title');
  const skillsTag = document.getElementById('classic-skills-tag');
  const skillsContainer = document.getElementById('classic-skills-matrix');

  if (skillsTitle) skillsTitle.textContent = data.ui.titleSkills;
  if (skillsTag) skillsTag.textContent = data.ui.skillsTag;
  if (skillsContainer) {
    skillsContainer.innerHTML = data.ui.skillCategories.map((cat, index) => `
      <div class="space-y-1">
        <span class="font-bold text-poster-charcoal flex items-center gap-1.5 font-heading">
          <span class="text-poster-coral-text">${renderIcon(cat.icon, 'w-4 h-4 shrink-0')}</span>
          <span>${escapeHtml(cat.title)}</span>
        </span>
        <p class="text-[11px] font-mono text-poster-muted pl-5.5 leading-relaxed">${escapeHtml(cat.items)}</p>
      </div>
      ${index < data.ui.skillCategories.length - 1 ? '<hr class="border-poster-line/60">' : ''}
    `).join('');
  }

  // Languages
  const langTitle = document.getElementById('classic-lang-title');
  const langContainer = document.getElementById('classic-lang-list');
  if (langTitle) langTitle.textContent = data.ui.titleLanguages;
  if (langContainer) {
    langContainer.innerHTML = data.languages.map((lang) => `
      <p class="text-xs text-poster-muted">
        <strong class="text-poster-charcoal">${escapeHtml(lang.language)}:</strong>
        <span class="font-semibold text-poster-charcoal/90">${escapeHtml(lang.level)}</span>
        ${lang.detail !== lang.level ? ` — ${escapeHtml(lang.detail)}` : ''}
      </p>
    `).join('');
  }

  // Summary switcher (Executive vs Tech Lead)
  const summaryTitle = document.getElementById('classic-summary-title');
  const btnExec = document.getElementById('btn-classic-sum-exec');
  const btnTech = document.getElementById('btn-classic-sum-tech');
  const summaryText = document.getElementById('classic-summary-text');

  if (summaryTitle) summaryTitle.textContent = data.ui.summaryTitle;
  if (btnExec && btnTech && summaryText) {
    const isExec = state.summaryType === 'executive';
    btnExec.innerHTML = `${renderIcon('user', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(data.ui.summaryExecutive)}</span>`;
    btnTech.innerHTML = `${renderIcon('cpu', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(data.ui.summaryTechnical)}</span>`;
    btnExec.setAttribute('aria-pressed', String(isExec));
    btnTech.setAttribute('aria-pressed', String(!isExec));

    const activeCls = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all bg-poster-coral-hover text-white shadow-sm';
    const idleCls = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all text-poster-muted hover:text-poster-charcoal';
    btnExec.className = isExec ? activeCls : idleCls;
    btnTech.className = isExec ? idleCls : activeCls;
    summaryText.textContent = isExec ? data.summaries.executive : data.summaries.technical;
  }

  // Education (id="section-education" is set on the section in index.html)
  const eduTitle = document.getElementById('classic-edu-title');
  const eduContainer = document.getElementById('classic-edu-grid');
  if (eduTitle) eduTitle.textContent = data.ui.titleEducation;
  if (eduContainer) {
    eduContainer.innerHTML = data.education.map((edu) => `
      <div class="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-poster-line">
        <span class="w-2.5 h-2.5 rounded-full bg-poster-coral mt-1.5 shrink-0" aria-hidden="true"></span>
        <div class="space-y-0.5">
          <h3 class="text-sm font-bold text-poster-charcoal">${escapeHtml(edu.degree)}</h3>
          <p class="text-xs text-poster-muted">${escapeHtml(edu.institution)}</p>
          <p class="text-[11px] font-mono text-poster-coral-text font-bold">${escapeHtml(edu.period)}</p>
          ${edu.description ? `<p class="text-xs text-poster-muted pt-1 leading-relaxed">${escapeHtml(edu.description)}</p>` : ''}
        </div>
      </div>
    `).join('');
  }

  // Experiences
  const expTitle = document.getElementById('classic-exp-title');
  const expContainer = document.getElementById('classic-exp-list');
  if (expTitle) expTitle.textContent = data.ui.titleExperience;
  if (expContainer) {
    expContainer.innerHTML = data.experiences.map((exp, idx) => `
      <article id="${escapeHtml(exp.id)}" class="p-5 sm:p-6 rounded-2xl bg-white ${idx === 0 ? 'border-2 border-poster-coral/40' : 'border border-poster-line'} shadow-xs space-y-4 hover:border-poster-coral transition-colors">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 border-b border-poster-line/70 pb-3">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h3 class="text-base sm:text-lg font-black font-heading text-poster-charcoal">${escapeHtml(exp.role)}</h3>
              <span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-poster-cream text-poster-charcoal border border-poster-line">${escapeHtml(exp.company)}</span>
            </div>
            <div class="flex items-center gap-1.5 text-xs font-bold text-poster-coral-text mt-1 flex-wrap">
              <span class="text-[10px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded bg-poster-coral-light text-poster-coral-text border border-poster-coral/25 font-black">${escapeHtml(data.ui.labelClient)}</span>
              <span>${escapeHtml(exp.client)}</span>
            </div>
          </div>
          <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${idx === 0 ? 'bg-poster-coral-light text-poster-coral-text border border-poster-coral/30' : 'bg-poster-cream text-poster-charcoal border border-poster-line'} uppercase tracking-wider shrink-0 self-start">
            ${escapeHtml(exp.period)}
          </span>
        </div>

        <p class="text-xs sm:text-sm text-poster-charcoal leading-relaxed">${escapeHtml(exp.narrative)}</p>

        ${exp.responsibilities.length > 0 ? `
          <div class="space-y-2 pt-0.5">
            <span class="text-[10px] font-mono font-black uppercase tracking-wider text-poster-muted flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-poster-coral" aria-hidden="true"></span>
              <span>${escapeHtml(data.ui.labelResponsibilities)}</span>
            </span>
            <div class="grid grid-cols-1 gap-2 text-xs text-poster-charcoal">
              ${exp.responsibilities.map((resp) => `
                <div class="p-2.5 rounded-xl bg-poster-cream/50 border border-poster-line/70">
                  <strong class="font-bold text-poster-charcoal">${escapeHtml(resp.title)}:</strong> ${escapeHtml(resp.description)}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${exp.quantifiableResults.length > 0 ? `
          <div class="p-3 rounded-xl bg-poster-coral-light/45 border border-poster-coral/20 space-y-1">
            <span class="text-[10px] font-mono font-black uppercase tracking-wider text-poster-coral-text block">${escapeHtml(data.ui.labelMetrics)}</span>
            <ul class="space-y-1 text-xs text-poster-charcoal">
              ${exp.quantifiableResults.map((result) => `<li class="flex items-start gap-1.5"><span class="text-poster-coral-text font-bold shrink-0" aria-hidden="true">▸</span><span>${escapeHtml(result)}</span></li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <div class="pt-0.5 space-y-2">
          <div class="text-[10px] font-mono font-black uppercase tracking-wider text-poster-muted flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-poster-coral" aria-hidden="true"></span>
            <span>${escapeHtml(data.ui.labelTools)}</span>
          </div>
          <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
            ${exp.tools.map((tool) => `<span class="px-2 py-0.5 rounded-md bg-poster-cream/80 text-poster-charcoal font-medium border border-poster-line/70">${escapeHtml(tool)}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }
}

/**
 * Smoothly scrolls to a Classic CV target element and briefly highlights it.
 * @param {string} targetId
 * @param {() => void} ensureClassicView
 */
export function jumpToClassicTarget(targetId, ensureClassicView) {
  ensureClassicView();
  window.setTimeout(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('milestone-highlight');
    window.setTimeout(() => {
      target.classList.remove('milestone-highlight');
    }, 1500);
  }, 80);
}
