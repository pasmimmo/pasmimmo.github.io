/**
 * Shared HTML escaping and formatting helpers.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

/**
 * Escapes untrusted or dynamic text for safe HTML interpolation.
 * @param {unknown} value
 * @returns {string}
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}

/**
 * Validates that a URL uses an allowed web or mail scheme.
 * @param {string} url
 * @returns {string}
 */
export function safeUrl(url) {
  const trimmed = String(url ?? '').trim();
  if (/^(https?:|mailto:|\/|\.)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '#';
}

/**
 * Normalizes layer codes into short display labels.
 * @param {string} code
 * @returns {string}
 */
export function formatLayerLabel(code) {
  if (code === 'L0' || code === '0') return 'L0 · Core';
  if (code === 'L1' || code === '1') return 'L1 · Platform';
  if (code === 'L2' || code === '2') return 'L2 · Cloud';
  return 'ALL';
}

/**
 * Normalizes layer input to canonical numeric string ('0' | '1' | '2' | 'ALL').
 * @param {string} code
 * @returns {'0' | '1' | '2' | 'ALL'}
 */
export function normalizeLayerCode(code) {
  const upper = String(code ?? '').toUpperCase();
  if (upper === 'L0' || upper === '0') return '0';
  if (upper === 'L1' || upper === '1') return '1';
  if (upper === 'L2' || upper === '2') return '2';
  return 'ALL';
}
