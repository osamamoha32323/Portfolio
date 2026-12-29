/**
 * URL normalization, validation, and display formatting utilities.
 * Ensures user-entered social/project links in the Admin Dashboard always
 * resolve safely as external URLs and display cleanly in the UI.
 */

const DANGEROUS_PROTOCOLS = /^(javascript|data|vbscript):/i;

/**
 * Normalizes an external HTTP(S) URL.
 * - Returns '' for blank/invalid values.
 * - Blocks dangerous protocols like javascript: or data:.
 * - Prepends https:// when a bare domain/path (e.g. "github.com/user") is entered.
 */
export function normalizeExternalUrl(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (DANGEROUS_PROTOCOLS.test(trimmed)) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Formats a URL for clean UI display (strips protocol, www., and trailing slash).
 * Example: "https://www.linkedin.com/in/osama-mohamed-4134b9380/" -> "linkedin.com/in/osama-mohamed-4134b9380"
 */
export function formatDisplayUrl(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return trimmed
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
}

/**
 * Strips formatting characters from a phone number for tel: href links.
 */
export function normalizePhoneHref(phone) {
  if (typeof phone !== 'string') return '';
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

/**
 * Normalizes a safe image/resume asset URL (allows relative paths, http(s), and safe data URLs only if needed).
 */
export function normalizeAssetUrl(raw, fallback = '') {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '__uploading__') return fallback;
  if (/^(javascript|vbscript):/i.test(trimmed)) return fallback;
  return trimmed;
}

/**
 * Normalizes URLs across an entire portfolio data object before persisting to Supabase.
 */
export function normalizePortfolioUrls(data) {
  if (!data || typeof data !== 'object') return data;
  const copy = JSON.parse(JSON.stringify(data));

  if (copy.personalInfo) {
    const p = copy.personalInfo;
    if (typeof p.email === 'string') p.email = p.email.trim();
    if (typeof p.phone === 'string') p.phone = p.phone.trim();
    if (typeof p.github === 'string') p.github = normalizeExternalUrl(p.github);
    if (typeof p.linkedin === 'string') p.linkedin = normalizeExternalUrl(p.linkedin);
    if (typeof p.upwork === 'string') p.upwork = normalizeExternalUrl(p.upwork);
    if (typeof p.whatsapp === 'string') p.whatsapp = normalizeExternalUrl(p.whatsapp);
    if (typeof p.portfolioUrl === 'string') p.portfolioUrl = normalizeExternalUrl(p.portfolioUrl);
  }

  if (Array.isArray(copy.projects)) {
    copy.projects = copy.projects.map((proj) => ({
      ...proj,
      demoUrl: typeof proj.demoUrl === 'string' ? normalizeExternalUrl(proj.demoUrl) : '',
      githubUrl: typeof proj.githubUrl === 'string' ? normalizeExternalUrl(proj.githubUrl) : '',
    }));
  }

  return copy;
}
