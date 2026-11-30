// ============================================================================
// Adjustable media base — ONE place to change where uploaded media is served.
// Default "/media" (folder: public/media). Override at build time with
// VITE_MEDIA_BASE, e.g. "/uploads", "/assets/media", or a CDN origin like
// "https://cdn.smkphoto.co.uk/media".
// ============================================================================
export const MEDIA_BASE =
  (import.meta.env.VITE_MEDIA_BASE as string | undefined)?.replace(/\/$/, "") || "/media";

/**
 * Resolve a stored media path to the configured MEDIA_BASE.
 * - Legacy WordPress paths (/wp-content/uploads/…) and /media/… are remapped
 *   to `${MEDIA_BASE}/…`, so content keeps working even before the DB is re-seeded.
 * - Local app assets (/img/…), data URIs and absolute http(s) URLs pass through.
 */
export function mediaUrl(src?: string | null): string {
  if (!src) return "";
  if (/^(https?:|data:)/i.test(src)) return src;
  const m = src.match(/(?:^|\/)(?:wp-content\/uploads|media)\/(.+)$/);
  if (m) return `${MEDIA_BASE}/${m[1]}`;
  return src;
}
