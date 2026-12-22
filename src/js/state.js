/**
 * Centralized application state and URL/localStorage synchronization.
 */

const LANG_STORAGE_KEY = 'pasmimmo_lang';

export const state = {
  data: null,
  lang: 'en',
  view: 'xray',
  layer: 'ALL',
  contextFilter: 'ALL',
  summaryType: 'executive',
  expandedStories: {},
  expandedExpDetails: {},
  expandedExpTools: {}
};

/**
 * Resolves the initial language from query string, localStorage, or English default.
 * @returns {'en' | 'it'}
 */
export function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang === 'en' || queryLang === 'it') {
    return queryLang;
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'it') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }
  return 'en';
}

/**
 * Persists selected language preference safely.
 * @param {'en' | 'it'} lang
 */
export function persistLang(lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors.
  }
}

/**
 * Reads initial view and layer from the current URL hash.
 * @returns {{ view: 'xray' | 'classic', layer: '0' | '1' | '2' | 'ALL' }}
 */
export function parseLocationHash() {
  const hash = (window.location.hash || '').replace('#', '').toUpperCase();
  if (hash === 'CLASSIC') {
    return { view: 'classic', layer: 'ALL' };
  }
  if (hash === 'L0' || hash === '0') {
    return { view: 'xray', layer: '0' };
  }
  if (hash === 'L1' || hash === '1') {
    return { view: 'xray', layer: '1' };
  }
  if (hash === 'L2' || hash === '2') {
    return { view: 'xray', layer: '2' };
  }
  return { view: 'xray', layer: 'ALL' };
}

/**
 * Keeps the URL hash in sync with the active view/layer without adding history noise.
 */
export function syncUrlHash() {
  if (!window.history || !window.history.replaceState) return;
  const targetHash = state.view === 'classic'
    ? '#classic'
    : state.layer === '0'
      ? '#L0'
      : state.layer === '1'
        ? '#L1'
        : state.layer === '2'
          ? '#L2'
          : '#ALL';
  if (window.location.hash !== targetHash) {
    window.history.replaceState(null, '', targetHash);
  }
}

/**
 * Returns the active locale payload from cv.json.
 */
export function getLocaleData() {
  return state.data ? state.data[state.lang] : null;
}
