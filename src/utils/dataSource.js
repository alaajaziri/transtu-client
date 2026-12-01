const MODE_KEY = 'transtu_data_source';
const REAL_API_KEY = 'transtu_real_api_url';
export const DATA_SOURCE_EVENT = 'transtu:data-source-changed';
export const DATA_SOURCE_MODES = { FAKE: 'fake', REAL: 'real' };

const FAKE_API_URL = (import.meta.env.VITE_FAKE_API_URL || '/api').replace(/\/+$/, '');

export function getDataSource() {
  return localStorage.getItem(MODE_KEY) === DATA_SOURCE_MODES.REAL
    ? DATA_SOURCE_MODES.REAL
    : DATA_SOURCE_MODES.FAKE;
}

export function getRealApiUrl() {
  return localStorage.getItem(REAL_API_KEY) || import.meta.env.VITE_REAL_API_URL || '';
}

export function getApiBaseUrl() {
  if (getDataSource() === DATA_SOURCE_MODES.FAKE) return FAKE_API_URL;
  return getRealApiUrl().replace(/\/+$/, '');
}

export function setDataSource(mode) {
  if (!Object.values(DATA_SOURCE_MODES).includes(mode)) throw new Error(`Unknown data source: ${mode}`);
  localStorage.setItem(MODE_KEY, mode);
  window.dispatchEvent(new Event(DATA_SOURCE_EVENT));
}

export function setRealApiUrl(value) {
  const url = value.trim().replace(/\/+$/, '');
  if (url) {
    let parsed;
    try { parsed = new URL(url); } catch { throw new Error('Enter a valid API URL, including http:// or https://.'); }
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error('The API URL must use http:// or https://.');
    }
    localStorage.setItem(REAL_API_KEY, url);
  } else {
    localStorage.removeItem(REAL_API_KEY);
  }
  window.dispatchEvent(new Event(DATA_SOURCE_EVENT));
}
