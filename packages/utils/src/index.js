export function normalizeSearchText(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '') // Strip Arabic diacritics for forgiving search
    .trim();
}

export function formatTimeRemaining(ms) {
  if (ms <= 0) return '0h 0m 0s';
  const hrs = Math.floor(ms / 3600000);
  const mins = Math.floor((ms % 3600000) / 60000);
  const secs = Math.floor((ms % 60000) / 1000);
  return `${hrs}h ${mins}m ${secs}s`;
}
