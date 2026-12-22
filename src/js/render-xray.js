import { renderIcon } from './icons.js';
import { getLocaleData, state } from './state.js';
import { escapeHtml, formatLayerLabel, safeUrl } from './utils.js';

const LAYER_BUTTON_IDLE = 'py-2.5 px-2 rounded-xl bg-poster-cream hover:bg-poster-coral-light text-poster-charcoal border border-poster-line transition-colors text-center flex items-center justify-center shadow-sm';
const LAYER_BUTTON_ACTIVE = {
  '0': 'py-2.5 px-2 rounded-xl bg-poster-teal-dark text-white border border-poster-teal-dark font-extrabold shadow-sm transition-colors text-center flex items-center justify-center',
  '1': 'py-2.5 px-2 rounded-xl bg-poster-coral-hover text-white border border-poster-coral-hover font-extrabold shadow-sm transition-colors text-center flex items-center justify-center',
  '2': 'py-2.5 px-2 rounded-xl bg-poster-yellow text-poster-charcoal border border-poster-yellow-dark font-extrabold shadow-sm transition-colors text-center flex items-center justify-center',
  ALL: 'py-2.5 px-2 rounded-xl bg-poster-charcoal text-white border border-poster-charcoal font-extrabold shadow-sm transition-colors text-center flex items-center justify-center'
};

/**
 * Loads assets/avatar.svg once as inline SVG so individual layers can be
 * toggled, hovered, focused, and triggered with mouse or keyboard.
 * @param {(layerCode: '0' | '1' | '2') => void} onSelectLayer
 */
export async function loadInlineAvatar(onSelectLayer) {
  const host = document.getElementById('xray-avatar-host');
  if (!host) return;

  try {
    const response = await fetch('./assets/avatar.svg');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const svgText = await response.text();
    const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
    const svgEl = doc.documentElement;
    if (svgEl.tagName.toLowerCase() !== 'svg') {
      throw new Error('Invalid avatar SVG payload');
    }
    host.replaceChildren(document.importNode(svgEl, true));

    const layerGroups = host.querySelectorAll('[data-layer]');
    layerGroups.forEach((group) => {
      const layerCode = group.getAttribute('data-layer');
      group.addEventListener('click', () => onSelectLayer(layerCode));
      group.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelectLayer(layerCode);
        }
      });
    });

    updateAvatarAriaLabels();
    updateAvatarXRay(state.layer);
  } catch (error) {
    console.error('Failed to load interactive avatar SVG:', error);
    host.innerHTML = `<div class="p-6 text-center text-xs font-mono text-poster-muted">Architecture diagram unavailable</div>`;
  }
}

/**
 * Updates ARIA labels on interactive avatar SVG groups for the active locale.
 */
export function updateAvatarAriaLabels() {
  const data = getLocaleData();
  if (!data) return;
  const mapping = [
    ['livello-scheletro', data.ui.avatarLayer0Aria],
    ['livello-pelle', data.ui.avatarLayer1Aria],
    ['livello-persona', data.ui.avatarLayer2Aria]
  ];
  for (const [id, label] of mapping) {
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-label', label);
  }
}

/**
 * Updates visual emphasis across the three SVG layers.
 * @param {'0' | '1' | '2' | 'ALL'} activeCode
 */
export function updateAvatarXRay(activeCode) {
  const svgAvatar = document.getElementById('xray-avatar-svg');
  const auraBackdrop = document.getElementById('xray-aura-backdrop');
  const gSkeleton = document.getElementById('livello-scheletro');
  const gSkin = document.getElementById('livello-pelle');
  const gPerson = document.getElementById('livello-persona');
  if (!gSkeleton || !gSkin || !gPerson) return;

  if (activeCode === '0') {
    svgAvatar?.classList.remove('xray-all-aura');
    if (auraBackdrop) auraBackdrop.style.opacity = '0';
    gPerson.style.opacity = '0.08';
    gPerson.style.filter = 'grayscale(100%)';
    gPerson.style.pointerEvents = 'none';
    gPerson.setAttribute('tabindex', '-1');
    gSkin.style.opacity = '0.12';
    gSkin.style.filter = 'grayscale(100%)';
    gSkin.style.pointerEvents = 'none';
    gSkin.setAttribute('tabindex', '-1');
    gSkeleton.style.opacity = '1';
    gSkeleton.style.filter = 'drop-shadow(0 0 10px rgba(0, 168, 133, 0.9))';
    gSkeleton.style.pointerEvents = 'auto';
    gSkeleton.setAttribute('tabindex', '0');
  } else if (activeCode === '1') {
    svgAvatar?.classList.remove('xray-all-aura');
    if (auraBackdrop) auraBackdrop.style.opacity = '0';
    gPerson.style.opacity = '0.12';
    gPerson.style.filter = 'grayscale(100%)';
    gPerson.style.pointerEvents = 'none';
    gPerson.setAttribute('tabindex', '-1');
    gSkin.style.opacity = '1';
    gSkin.style.filter = 'drop-shadow(0 0 8px rgba(226, 81, 58, 0.8))';
    gSkin.style.pointerEvents = 'auto';
    gSkin.setAttribute('tabindex', '0');
    gSkeleton.style.opacity = '0';
    gSkeleton.style.filter = 'none';
    gSkeleton.style.pointerEvents = 'none';
    gSkeleton.setAttribute('tabindex', '-1');
  } else if (activeCode === '2') {
    svgAvatar?.classList.remove('xray-all-aura');
    if (auraBackdrop) auraBackdrop.style.opacity = '0';
    gPerson.style.opacity = '1';
    gPerson.style.filter = 'drop-shadow(0 0 8px rgba(240, 190, 47, 0.85))';
    gPerson.style.pointerEvents = 'auto';
    gPerson.setAttribute('tabindex', '0');
    gSkin.style.opacity = '1';
    gSkin.style.filter = 'none';
    gSkin.style.pointerEvents = 'auto';
    gSkin.setAttribute('tabindex', '0');
    gSkeleton.style.opacity = '0';
    gSkeleton.style.filter = 'none';
    gSkeleton.style.pointerEvents = 'none';
    gSkeleton.setAttribute('tabindex', '-1');
  } else {
    svgAvatar?.classList.add('xray-all-aura');
    if (auraBackdrop) auraBackdrop.style.opacity = '1';
    gPerson.style.opacity = '1';
    gPerson.style.filter = 'none';
    gPerson.style.pointerEvents = 'auto';
    gPerson.setAttribute('tabindex', '0');
    gSkin.style.opacity = '1';
    gSkin.style.filter = 'none';
    gSkin.style.pointerEvents = 'auto';
    gSkin.setAttribute('tabindex', '0');
    gSkeleton.style.opacity = '0';
    gSkeleton.style.filter = 'none';
    gSkeleton.style.pointerEvents = 'none';
    gSkeleton.setAttribute('tabindex', '-1');
  }
}

/**
 * Syncs layer selector buttons, slider value, and aria-pressed/aria-valuetext states.
 */
export function updateLayerControls() {
  const data = getLocaleData();
  const allLabel = data?.ui?.xrayAllLabel || 'ALL';
  const layer = state.layer;
  const slider = document.getElementById('xray-depth-slider');
  const depthVal = document.getElementById('xray-depth-value');
  const currentCodeEl = document.getElementById('xray-current-code');

  const meta = {
    '0': { value: '0', text: '0 / 3 (L0 · Core)', label: 'L0 · Core' },
    '1': { value: '1', text: '1 / 3 (L1 · Platform)', label: 'L1 · Platform' },
    '2': { value: '2', text: '2 / 3 (L2 · Cloud)', label: 'L2 · Cloud' },
    ALL: { value: '3', text: `3 / 3 (${allLabel})`, label: allLabel }
  }[layer];

  if (slider) {
    slider.value = meta.value;
    slider.setAttribute('aria-valuetext', meta.text);
  }
  if (depthVal) depthVal.textContent = meta.text;
  if (currentCodeEl) currentCodeEl.textContent = meta.label;

  const buttonIds = [
    ['btn-layer-0', '0'],
    ['btn-layer-1', '1'],
    ['btn-layer-2', '2'],
    ['btn-layer-all', 'ALL']
  ];
  for (const [id, code] of buttonIds) {
    const btn = document.getElementById(id);
    if (!btn) continue;
    const isActive = layer === code;
    btn.className = isActive ? LAYER_BUTTON_ACTIVE[code] : LAYER_BUTTON_IDLE;
    btn.setAttribute('aria-pressed', String(isActive));
  }

  updateAvatarXRay(layer);
}

/**
 * Renders the full Interactive X-Ray view below the scanner controls.
 */
export function renderXRayView() {
  const data = getLocaleData();
  if (!data) return;

  updateAvatarAriaLabels();
  updateLayerControls();

  const headerContainer = document.getElementById('inspector-layer-header');
  const techListContainer = document.getElementById('inspector-tech-list');
  const expListContainer = document.getElementById('inspector-exp-list');
  const starListContainer = document.getElementById('inspector-star-list');
  const homelabListContainer = document.getElementById('inspector-homelab-list');
  const countBadge = document.getElementById('xray-tech-count-badge');
  const filterContainer = document.getElementById('xray-context-filters');

  if (!headerContainer || !techListContainer || !expListContainer || !starListContainer || !homelabListContainer) {
    return;
  }

  const activeLayerKey = state.layer === '0'
    ? 'L0'
    : state.layer === '1'
      ? 'L1'
      : state.layer === '2'
        ? 'L2'
        : 'ALL';

  // Layer overview panel
  if (state.layer === 'ALL') {
    const layerSummaryCard = (code, headingClass) => {
      const layerObj = data.layers[code];
      const numeric = code.slice(1);
      const chips = layerObj.technologies
        .map((tech) => `<span class="text-[10px] leading-tight px-1.5 py-0.5 rounded bg-poster-cream border border-poster-line/80 text-poster-charcoal">${escapeHtml(tech.name.split(' (')[0])}</span>`)
        .join('');
      return `
        <button type="button" data-select-layer="${numeric}" class="flex flex-col items-start justify-start text-left p-2.5 rounded-xl bg-white hover:bg-poster-coral-light/50 border border-poster-line text-poster-charcoal transition-colors space-y-1.5">
          <strong class="${headingClass} block text-xs font-extrabold">${escapeHtml(layerObj.name)}</strong>
          <div class="flex flex-wrap gap-1">${chips}</div>
        </button>
      `;
    };

    headerContainer.innerHTML = `
      <div class="flex items-center justify-between gap-2 border-b border-poster-line/70 pb-2">
        <div>
          <span class="text-[10px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded bg-poster-yellow text-poster-charcoal">
            ${escapeHtml(data.ui.xrayAllBadge)}
          </span>
          <h3 class="text-sm sm:text-base font-black font-heading text-poster-charcoal mt-1">
            ${escapeHtml(data.ui.xrayAllHeading)}
          </h3>
        </div>
        <span class="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-poster-cream text-poster-charcoal border border-poster-line shrink-0">
          ${escapeHtml(data.ui.xrayAllLabel)}
        </span>
      </div>
      <p class="text-xs text-poster-muted leading-relaxed">
        ${escapeHtml(data.ui.xrayAllDesc)}
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-0.5 font-mono">
        ${layerSummaryCard('L0', 'text-poster-teal-text')}
        ${layerSummaryCard('L1', 'text-poster-coral-text')}
        ${layerSummaryCard('L2', 'text-poster-amber-text')}
      </div>
    `;
  } else {
    const layer = data.layers[activeLayerKey];
    const badgeClass = activeLayerKey === 'L0'
      ? 'bg-poster-teal-dark text-white'
      : activeLayerKey === 'L1'
        ? 'bg-poster-coral-hover text-white'
        : 'bg-poster-yellow text-poster-charcoal';
    const dotClass = activeLayerKey === 'L0'
      ? 'bg-poster-teal'
      : activeLayerKey === 'L1'
        ? 'bg-poster-coral'
        : 'bg-poster-yellow-dark';

    headerContainer.innerHTML = `
      <div class="flex items-center justify-between gap-2 border-b border-poster-line/70 pb-2.5">
        <div>
          <span class="text-[10px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded ${badgeClass}">
            ${escapeHtml(layer.name)}
          </span>
          <h3 class="text-base sm:text-lg font-black font-heading text-poster-charcoal mt-1">
            ${escapeHtml(layer.name)} — ${escapeHtml(layer.subtitle)}
          </h3>
        </div>
        <span class="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-poster-cream text-poster-charcoal border border-poster-line shrink-0">
          ${layer.technologies.length} ${escapeHtml(data.ui.techUnit)}
        </span>
      </div>
      <p class="text-xs sm:text-sm text-poster-muted leading-relaxed">
        ${escapeHtml(layer.concept)}
      </p>
      <ul class="space-y-1 text-xs text-poster-charcoal bg-white/80 rounded-xl p-3 border border-poster-line/70">
        ${layer.metrics.map((metric) => `<li class="flex items-start gap-2"><span class="text-poster-coral-text font-bold shrink-0" aria-hidden="true">▸</span><span>${escapeHtml(metric)}</span></li>`).join('')}
      </ul>
      <div class="space-y-1.5 pt-0.5">
        <span class="text-[10px] font-mono font-black uppercase tracking-wider text-poster-charcoal block">
          ${escapeHtml(data.ui.xrayLayerTechHeading)}
        </span>
        <div class="flex flex-wrap gap-1.5">
          ${layer.technologies.map((tech) => `
            <span class="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-white border border-poster-line text-poster-charcoal shadow-sm">
              <span class="w-1.5 h-1.5 rounded-full ${dotClass}" aria-hidden="true"></span>
              <span>${escapeHtml(tech.name)}</span>
            </span>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Context filter pills
  const allLayerTechs = state.layer === 'ALL'
    ? [
        ...data.layers.L2.technologies,
        ...data.layers.L1.technologies,
        ...data.layers.L0.technologies
      ]
    : data.layers[activeLayerKey].technologies;

  if (filterContainer) {
    const filterOpts = [
      { key: 'ALL', label: data.ui.filterContextAll },
      { key: 'Sisal', label: data.ui.filterContextSisal },
      { key: 'WBA', label: data.ui.filterContextWba },
      { key: 'Homelab', label: data.ui.filterContextHomelab }
    ];
    filterContainer.innerHTML = filterOpts.map((opt) => {
      const isActive = state.contextFilter === opt.key;
      const cls = isActive
        ? 'text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg transition-all border bg-poster-coral-hover text-white border-poster-coral-hover shadow-sm'
        : 'text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg transition-all border bg-white text-poster-muted hover:text-poster-charcoal border-poster-line';
      return `<button type="button" data-context-filter="${opt.key}" aria-pressed="${isActive}" class="${cls}">${escapeHtml(opt.label)}</button>`;
    }).join('');
  }

  const filteredTechs = allLayerTechs.filter((tech) => {
    if (state.contextFilter === 'ALL') return true;
    const ctx = String(tech.context || '').toLowerCase();
    if (state.contextFilter === 'Sisal') return ctx.includes('sisal') || ctx.includes('flutter');
    if (state.contextFilter === 'WBA') return ctx.includes('wba') || ctx.includes('walgreens');
    if (state.contextFilter === 'Homelab') return ctx.includes('homelab') || ctx.includes('smartdisplay') || ctx.includes('iot') || ctx.includes('edge');
    return true;
  });

  if (countBadge) {
    countBadge.textContent = `${filteredTechs.length} / ${allLayerTechs.length} ${data.ui.techUnit}`;
  }

  techListContainer.innerHTML = filteredTechs.map((tech) => {
    const dotCls = tech.layers.includes('L0')
      ? 'bg-poster-teal'
      : tech.layers.includes('L1')
        ? 'bg-poster-coral'
        : 'bg-poster-yellow-dark';
    return `
      <div class="p-3.5 rounded-xl bg-white border border-poster-line shadow-sm space-y-2 hover:border-poster-coral/50 transition-colors">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full shrink-0 ${dotCls}" aria-hidden="true"></span>
            <h4 class="text-xs sm:text-sm font-bold font-heading text-poster-charcoal">${escapeHtml(tech.name)}</h4>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            ${tech.layers.map((layerCode) => `<button type="button" data-select-layer="${escapeHtml(layerCode)}" class="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-poster-cream hover:bg-poster-coral-light text-poster-charcoal border border-poster-line transition-colors">${escapeHtml(formatLayerLabel(layerCode))}</button>`).join('')}
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
          <div class="sm:col-span-4 text-poster-muted">
            <span class="block text-[10px] font-mono font-bold uppercase text-poster-charcoal/80">${escapeHtml(data.ui.xrayColScope)}</span>
            ${escapeHtml(tech.scope)}
          </div>
          <div class="sm:col-span-3 text-poster-muted">
            <span class="block text-[10px] font-mono font-bold uppercase text-poster-charcoal/80">${escapeHtml(data.ui.xrayColContext)}</span>
            <span class="font-medium text-poster-charcoal">${escapeHtml(tech.context)}</span>
          </div>
          <div class="sm:col-span-5 p-2 rounded-lg bg-poster-cream/60 border border-poster-line/70 text-poster-charcoal">
            <span class="block text-[10px] font-mono font-bold uppercase text-poster-coral-text">${escapeHtml(data.ui.xrayColValue)}</span>
            <span class="text-[11px] font-medium leading-snug block mt-0.5">${escapeHtml(tech.value)}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Related experiences
  const relatedExps = data.experiences.filter((exp) => state.layer === 'ALL' || exp.layers.includes(activeLayerKey));
  expListContainer.innerHTML = relatedExps.map((exp) => {
    const isDetailsOpen = Boolean(state.expandedExpDetails[exp.id]);
    const isToolsOpen = Boolean(state.expandedExpTools[exp.id]);
    const visibleTools = isToolsOpen ? exp.tools : exp.tools.slice(0, 6);
    const detailsPanelId = `xray-exp-details-${escapeHtml(exp.id)}`;
    return `
      <article class="p-4 rounded-xl bg-white border border-poster-line shadow-sm space-y-2.5 hover:border-poster-coral/50 transition-colors">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 border-b border-poster-line/60 pb-2">
          <div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <h4 class="text-xs sm:text-sm font-black font-heading text-poster-charcoal">${escapeHtml(exp.role)}</h4>
              <span class="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-poster-cream border border-poster-line">${escapeHtml(exp.company)}</span>
            </div>
            <p class="text-[11px] font-bold text-poster-coral-text mt-0.5">
              ${escapeHtml(data.ui.labelClient)}: ${escapeHtml(exp.client)}
            </p>
          </div>
          <div class="flex items-center gap-1 flex-wrap shrink-0">
            ${exp.layers.map((layerCode) => `<button type="button" data-select-layer="${escapeHtml(layerCode)}" class="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-poster-charcoal hover:bg-poster-coral-hover text-white transition-colors">${escapeHtml(formatLayerLabel(layerCode))}</button>`).join('')}
            <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-poster-cream text-poster-muted border border-poster-line">${escapeHtml(exp.period)}</span>
          </div>
        </div>

        <p class="text-xs text-poster-charcoal leading-relaxed">${escapeHtml(exp.narrative)}</p>

        ${exp.quantifiableResults.length > 0 ? `
          <div class="space-y-1 p-2.5 rounded-lg bg-poster-cream/60 border border-poster-line/70">
            <span class="text-[10px] font-mono font-black uppercase text-poster-coral-text block">${escapeHtml(data.ui.labelMetrics)}</span>
            <ul class="space-y-0.5 text-[11px] text-poster-charcoal">
              ${exp.quantifiableResults.map((result) => `<li class="flex items-start gap-1.5"><span class="text-poster-coral-text font-bold shrink-0" aria-hidden="true">▸</span><span>${escapeHtml(result)}</span></li>`).join('')}
            </ul>
          </div>
        ` : ''}

        ${exp.responsibilities.length > 0 ? `
          <div class="pt-0.5">
            <button type="button" data-toggle-exp-details="${escapeHtml(exp.id)}" aria-expanded="${isDetailsOpen}" aria-controls="${detailsPanelId}" class="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-poster-cream hover:bg-poster-coral-light text-poster-charcoal border border-poster-line transition-colors">
              ${renderIcon(isDetailsOpen ? 'chevronDown' : 'chevronRight', 'w-3.5 h-3.5 shrink-0')}
              <span>${escapeHtml(isDetailsOpen ? data.ui.btnDetailsHide : data.ui.btnDetailsShow)} (${exp.responsibilities.length})</span>
            </button>
            <div id="${detailsPanelId}" ${isDetailsOpen ? '' : 'hidden'} class="grid grid-cols-1 gap-1.5 text-xs text-poster-charcoal mt-2">
              ${exp.responsibilities.map((resp) => `
                <div class="p-2 rounded-lg bg-poster-cream/50 border border-poster-line/70">
                  <strong class="font-bold text-poster-charcoal">${escapeHtml(resp.title)}:</strong> ${escapeHtml(resp.description)}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="flex flex-wrap gap-1 text-[10px] font-mono pt-0.5">
          ${visibleTools.map((tool) => `<span class="px-1.5 py-0.5 rounded bg-poster-cream text-poster-charcoal border border-poster-line/70">${escapeHtml(tool)}</span>`).join('')}
          ${exp.tools.length > 6 ? `
            <button type="button" data-toggle-exp-tools="${escapeHtml(exp.id)}" aria-expanded="${isToolsOpen}" class="px-1.5 py-0.5 rounded bg-white hover:bg-poster-coral-light text-poster-coral-text font-bold border border-poster-line transition-colors">
              ${isToolsOpen ? '−' : `+${exp.tools.length - 6}`}
            </button>
          ` : ''}
        </div>
      </article>
    `;
  }).join('');

  // STAR troubleshooting cases
  const filteredStories = data.starStories.filter((story) => state.layer === 'ALL' || story.layers.includes(activeLayerKey));
  if (filteredStories.length === 0) {
    starListContainer.innerHTML = `<p class="text-xs text-poster-muted italic">${escapeHtml(data.ui.xrayEmptyStar)}</p>`;
  } else {
    starListContainer.innerHTML = filteredStories.map((story) => {
      const isExpanded = Boolean(state.expandedStories[story.id]);
      const panelId = `star-panel-${escapeHtml(story.id)}`;
      return `
        <article class="p-3.5 rounded-xl bg-white border border-poster-line shadow-sm space-y-2.5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-poster-line/60 pb-2">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[10px] font-mono font-black px-1.5 py-0.5 rounded bg-poster-coral-hover text-white">${escapeHtml(story.code)}</span>
                <h4 class="text-xs sm:text-sm font-bold font-heading text-poster-charcoal">${escapeHtml(story.title)}</h4>
              </div>
              <span class="text-[10px] font-mono text-poster-muted">${escapeHtml(story.badge)}</span>
            </div>
            <button type="button" data-toggle-story="${escapeHtml(story.id)}" aria-expanded="${isExpanded}" aria-controls="${panelId}" class="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-poster-cream text-poster-charcoal border border-poster-line hover:border-poster-coral transition-colors shrink-0 self-start sm:self-center">
              ${renderIcon(isExpanded ? 'chevronDown' : 'chevronRight', 'w-3.5 h-3.5 shrink-0')}
              <span>${escapeHtml(isExpanded ? data.ui.btnDetailsHide : data.ui.btnDetailsShow)}</span>
            </button>
          </div>
          <p class="text-xs text-poster-charcoal">
            <strong>${escapeHtml(data.ui.xrayResult)}:</strong> ${escapeHtml(story.result)}
          </p>
          <div id="${panelId}" ${isExpanded ? '' : 'hidden'} class="space-y-1.5 pt-1.5 border-t border-poster-line/60 text-xs">
            <div class="p-2 rounded-lg bg-poster-cream/50 border border-poster-line">
              <strong class="font-mono text-[10px] uppercase text-poster-charcoal block">${escapeHtml(data.ui.xraySituation)}</strong>
              <p class="text-poster-charcoal/90 mt-0.5">${escapeHtml(story.situation)}</p>
            </div>
            <div class="p-2 rounded-lg bg-poster-cream/50 border border-poster-line">
              <strong class="font-mono text-[10px] uppercase text-poster-charcoal block">${escapeHtml(data.ui.xrayTask)}</strong>
              <p class="text-poster-charcoal/90 mt-0.5">${escapeHtml(story.task)}</p>
            </div>
            <div class="p-2 rounded-lg bg-poster-cream/50 border border-poster-line">
              <strong class="font-mono text-[10px] uppercase text-poster-coral-text block">${escapeHtml(data.ui.xrayAction)}</strong>
              <p class="text-poster-charcoal/90 mt-0.5">${escapeHtml(story.action)}</p>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Homelab & edge projects
  const filteredHomelab = data.homelab.filter((project) => state.layer === 'ALL' || project.layers.includes(activeLayerKey));
  if (filteredHomelab.length === 0) {
    homelabListContainer.innerHTML = `<p class="text-xs text-poster-muted italic">${escapeHtml(data.ui.xrayEmptyHomelab)}</p>`;
  } else {
    homelabListContainer.innerHTML = filteredHomelab.map((project) => `
      <article class="p-3.5 rounded-xl bg-white border border-poster-line shadow-sm space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 class="text-xs sm:text-sm font-bold font-heading text-poster-charcoal">${escapeHtml(project.title)}</h4>
            <span class="text-[10px] font-mono text-poster-muted">${escapeHtml(project.category)}</span>
          </div>
          ${project.repo ? `
            <a href="${safeUrl(project.repo)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-mono font-bold text-poster-coral-text hover:underline inline-flex items-center gap-1">
              <span>${escapeHtml(project.repoDisplay)}</span>
              ${renderIcon('externalLink', 'w-3 h-3 shrink-0')}
            </a>
          ` : ''}
        </div>
        <p class="text-xs text-poster-charcoal/90">${escapeHtml(project.description)}</p>
        <ul class="space-y-0.5 text-xs text-poster-charcoal pt-0.5">
          ${project.highlights.map((hl) => `<li class="flex items-start gap-1.5"><span class="text-poster-coral-text font-bold shrink-0" aria-hidden="true">▸</span><span>${escapeHtml(hl)}</span></li>`).join('')}
        </ul>
      </article>
    `).join('');
  }
}
