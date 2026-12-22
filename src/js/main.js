import { renderIcon } from './icons.js';
import { jumpToClassicTarget, renderClassicView } from './render-classic.js';
import { renderPrintView } from './render-print.js';
import { loadInlineAvatar, renderXRayView, updateAvatarXRay } from './render-xray.js';
import { getLocaleData, parseLocationHash, persistLang, resolveInitialLang, state, syncUrlHash } from './state.js';
import { escapeHtml, normalizeLayerCode } from './utils.js';

const VIEW_BTN_ACTIVE = 'inline-flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors bg-poster-coral-hover text-white shadow-sm whitespace-nowrap';
const VIEW_BTN_IDLE = 'inline-flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors text-poster-muted hover:text-poster-charcoal whitespace-nowrap';
const LANG_BTN_ACTIVE = 'px-2.5 py-1 rounded-lg transition-colors bg-poster-coral-hover text-white shadow-sm';
const LANG_BTN_IDLE = 'px-2.5 py-1 rounded-lg transition-colors text-poster-muted hover:text-poster-charcoal';

function setViewMode(mode, updateHash = true) {
  state.view = mode === 'classic' ? 'classic' : 'xray';
  const xrayContainer = document.getElementById('xray-view-container');
  const classicContainer = document.getElementById('classic-view-container');
  const btnXray = document.getElementById('btn-view-xray');
  const btnClassic = document.getElementById('btn-view-classic');

  const isXray = state.view === 'xray';
  if (xrayContainer) xrayContainer.hidden = !isXray;
  if (classicContainer) classicContainer.hidden = isXray;

  if (btnXray) {
    btnXray.className = isXray ? VIEW_BTN_ACTIVE : VIEW_BTN_IDLE;
    btnXray.setAttribute('aria-pressed', String(isXray));
  }
  if (btnClassic) {
    btnClassic.className = isXray ? VIEW_BTN_IDLE : VIEW_BTN_ACTIVE;
    btnClassic.setAttribute('aria-pressed', String(!isXray));
  }

  if (updateHash) syncUrlHash();
}

function selectLayer(code, updateHash = true) {
  state.layer = normalizeLayerCode(code);
  renderXRayView();
  if (updateHash) syncUrlHash();
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'it') return;
  state.lang = lang;
  persistLang(lang);
  document.documentElement.lang = lang;
  renderApp();
}

function renderChrome() {
  const data = getLocaleData();
  if (!data) return;

  document.title = data.ui.docTitle;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('skip-to-content', data.ui.skipToContent);
  setText('hero-greeting', data.ui.heroGreeting);
  setText('hero-nickname-prefix', data.ui.heroNicknamePrefix);
  setText('btn-contacts-label', data.ui.btnContacts);
  setText('btn-print-label', data.ui.btnPrint);
  setText('contacts-panel-title', data.ui.contactsPanelTitle);
  setText('xray-section-title', data.ui.xraySectionTitle);
  setText('xray-section-sub', data.ui.xraySectionSub);
  setText('xray-selection-label', data.ui.xraySelectionLabel);
  setText('xray-depth-label', data.ui.xrayDepth);
  setText('btn-layer-all', data.ui.xrayAllLabel);
  setText('xray-tick-all', data.ui.xrayAllLabel);

  const controls = document.getElementById('cv-controls');
  if (controls) controls.setAttribute('aria-label', data.ui.controlsAriaLabel);

  const btnXray = document.getElementById('btn-view-xray');
  const btnClassic = document.getElementById('btn-view-classic');
  if (btnXray) btnXray.innerHTML = `${renderIcon('scan', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(data.ui.viewInteractive)}</span>`;
  if (btnClassic) btnClassic.innerHTML = `${renderIcon('file', 'w-3.5 h-3.5 shrink-0')}<span>${escapeHtml(data.ui.viewClassic)}</span>`;

  const techTitle = document.getElementById('xray-tech-title');
  const expTitle = document.getElementById('xray-related-exp-title');
  const starTitle = document.getElementById('xray-star-title');
  const homelabTitle = document.getElementById('xray-homelab-title');

  if (techTitle) techTitle.innerHTML = `<span class="text-poster-coral-text">${renderIcon('bolt', 'w-4 h-4 shrink-0')}</span><span>${escapeHtml(data.ui.xrayTechTitle)}</span>`;
  if (expTitle) expTitle.innerHTML = `<span class="text-poster-coral-text">${renderIcon('briefcase', 'w-4 h-4 shrink-0')}</span><span>${escapeHtml(data.ui.xrayRelatedExpTitle)}</span>`;
  if (starTitle) starTitle.innerHTML = `<span class="text-poster-coral-text">${renderIcon('alert', 'w-4 h-4 shrink-0')}</span><span>${escapeHtml(data.ui.xrayStarTitle)}</span>`;
  if (homelabTitle) homelabTitle.innerHTML = `<span class="text-poster-coral-text">${renderIcon('server', 'w-4 h-4 shrink-0')}</span><span>${escapeHtml(data.ui.xrayHomelabTitle)}</span>`;
  setText('xray-star-sub', data.ui.xrayStarSub);

  const btnEn = document.getElementById('btn-lang-en');
  const btnIt = document.getElementById('btn-lang-it');
  if (btnEn && btnIt) {
    const isEn = state.lang === 'en';
    btnEn.className = isEn ? LANG_BTN_ACTIVE : LANG_BTN_IDLE;
    btnIt.className = isEn ? LANG_BTN_IDLE : LANG_BTN_ACTIVE;
    btnEn.setAttribute('aria-pressed', String(isEn));
    btnIt.setAttribute('aria-pressed', String(!isEn));
  }

  const footer = document.getElementById('footer-text');
  if (footer) {
    footer.innerHTML = `${escapeHtml(data.contact.name)} (<span class="font-bold text-poster-coral-text">@${escapeHtml(data.contact.nickname)}</span>) · ${escapeHtml(data.contact.role)} · <a href="${escapeHtml(data.contact.website)}" class="text-poster-coral-text font-bold hover:underline">${escapeHtml(data.contact.websiteDisplay)}</a>`;
  }
}

function renderApp() {
  renderChrome();
  setViewMode(state.view, false);
  renderXRayView();
  renderClassicView();
  renderPrintView();
}

/**
 * Precise popover positioning fallback for browsers without CSS Anchor Positioning
 * and lightweight click/Escape toggle fallback when native Popover API is missing.
 */
function setupPopoverPositioning() {
  const popover = document.getElementById('contacts-popover');
  const trigger = document.getElementById('btn-contacts-top');
  if (!popover || !trigger) return;

  const positionRelativeToTrigger = () => {
    const rect = trigger.getBoundingClientRect();
    const width = popover.offsetWidth || 272;
    const left = Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8);
    popover.style.top = `${Math.round(rect.bottom + 8)}px`;
    popover.style.left = `${Math.round(left)}px`;
    popover.style.right = 'auto';
  };

  const hasAnchorPositioning = typeof CSS !== 'undefined' && CSS.supports('position-area', 'block-end span-inline-start');
  if ('popover' in HTMLElement.prototype) {
    if (!hasAnchorPositioning) {
      popover.addEventListener('toggle', (event) => {
        if (event.newState === 'open') positionRelativeToTrigger();
      });
      window.addEventListener('resize', () => {
        if (popover.matches(':popover-open')) positionRelativeToTrigger();
      });
    }
    return;
  }

  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    const willOpen = !popover.classList.contains('is-open-fallback');
    popover.classList.toggle('is-open-fallback', willOpen);
    if (willOpen) positionRelativeToTrigger();
  });
  document.addEventListener('click', (event) => {
    if (!popover.contains(event.target) && !trigger.contains(event.target)) {
      popover.classList.remove('is-open-fallback');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') popover.classList.remove('is-open-fallback');
  });
}

function setupEventListeners() {
  document.getElementById('btn-view-xray')?.addEventListener('click', () => setViewMode('xray'));
  document.getElementById('btn-view-classic')?.addEventListener('click', () => setViewMode('classic'));
  document.getElementById('btn-lang-en')?.addEventListener('click', () => setLanguage('en'));
  document.getElementById('btn-lang-it')?.addEventListener('click', () => setLanguage('it'));
  document.getElementById('btn-print-top')?.addEventListener('click', () => window.print());

  document.getElementById('btn-classic-sum-exec')?.addEventListener('click', () => {
    state.summaryType = 'executive';
    renderClassicView();
  });
  document.getElementById('btn-classic-sum-tech')?.addEventListener('click', () => {
    state.summaryType = 'technical';
    renderClassicView();
  });

  // Top-level layer selector buttons with hover preview
  const layerMap = [
    ['btn-layer-0', '0'],
    ['btn-layer-1', '1'],
    ['btn-layer-2', '2'],
    ['btn-layer-all', 'ALL']
  ];
  for (const [id, code] of layerMap) {
    const btn = document.getElementById(id);
    if (!btn) continue;
    btn.addEventListener('click', () => selectLayer(code));
    btn.addEventListener('mouseenter', () => updateAvatarXRay(code));
    btn.addEventListener('mouseleave', () => updateAvatarXRay(state.layer));
  }

  // Range slider depth control
  document.getElementById('xray-depth-slider')?.addEventListener('input', (event) => {
    const value = Number.parseInt(event.target.value, 10);
    if (value === 0) selectLayer('0');
    else if (value === 1) selectLayer('1');
    else if (value === 2) selectLayer('2');
    else selectLayer('ALL');
  });

  // Delegated click handlers for dynamically rendered controls
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const layerTrigger = target.closest('[data-select-layer]');
    if (layerTrigger) {
      selectLayer(layerTrigger.getAttribute('data-select-layer'));
      return;
    }

    const filterTrigger = target.closest('[data-context-filter]');
    if (filterTrigger) {
      state.contextFilter = filterTrigger.getAttribute('data-context-filter') || 'ALL';
      renderXRayView();
      return;
    }

    const expDetailsTrigger = target.closest('[data-toggle-exp-details]');
    if (expDetailsTrigger) {
      const id = expDetailsTrigger.getAttribute('data-toggle-exp-details');
      state.expandedExpDetails[id] = !state.expandedExpDetails[id];
      renderXRayView();
      return;
    }

    const expToolsTrigger = target.closest('[data-toggle-exp-tools]');
    if (expToolsTrigger) {
      const id = expToolsTrigger.getAttribute('data-toggle-exp-tools');
      state.expandedExpTools[id] = !state.expandedExpTools[id];
      renderXRayView();
      return;
    }

    const storyTrigger = target.closest('[data-toggle-story]');
    if (storyTrigger) {
      const id = storyTrigger.getAttribute('data-toggle-story');
      state.expandedStories[id] = !state.expandedStories[id];
      renderXRayView();
      return;
    }

    const jumpTrigger = target.closest('[data-jump-target]');
    if (jumpTrigger) {
      const targetId = jumpTrigger.getAttribute('data-jump-target');
      jumpToClassicTarget(targetId, () => setViewMode('classic'));
    }
  });

  // Keyboard shortcuts (0 / 1 / 2 / A) outside text inputs
  window.addEventListener('keydown', (event) => {
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key.toUpperCase();
    if (key === '0' || key === '1' || key === '2') {
      event.preventDefault();
      if (state.view !== 'xray') setViewMode('xray', false);
      selectLayer(key);
    } else if (key === 'A') {
      event.preventDefault();
      if (state.view !== 'xray') setViewMode('xray', false);
      selectLayer('ALL');
    }
  });

  // Browser back/forward hash navigation
  window.addEventListener('hashchange', () => {
    const parsed = parseLocationHash();
    state.view = parsed.view;
    state.layer = parsed.layer;
    setViewMode(state.view, false);
    renderXRayView();
  });

  setupPopoverPositioning();
}

async function init() {
  state.lang = resolveInitialLang();
  document.documentElement.lang = state.lang;

  const initialRoute = parseLocationHash();
  state.view = initialRoute.view;
  state.layer = initialRoute.layer;

  try {
    const response = await fetch('./data/cv.json');
    if (!response.ok) {
      throw new Error(`Failed to fetch cv.json (HTTP ${response.status})`);
    }
    state.data = await response.json();
  } catch (error) {
    console.error('Initialization error:', error);
    const main = document.getElementById('main-content');
    if (main) {
      main.innerHTML = '<div class="p-8 text-center font-mono text-sm text-poster-coral-text">Unable to load portfolio data. Please reload the page.</div>';
    }
    return;
  }

  setupEventListeners();
  renderApp();
  await loadInlineAvatar((layerCode) => selectLayer(layerCode));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
