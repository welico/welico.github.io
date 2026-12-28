// Visitor-facing display rules for products (Welico.com UI/UX plan, "정보 구조와 문구", WI-244).
// Notion's internal Status values only decide what is listed; visitors see the translated badge.

/** strings.ts key of the badge for each publishable Notion Status. */
export const STATUS_KEYS = {
  Launched: 'status.launched',
  'MVP Ready': 'status.mvpReady',
  Building: 'status.building',
} as const;

export type ProductStatus = keyof typeof STATUS_KEYS;

export function isPublicStatus(status: string): status is ProductStatus {
  return Object.hasOwn(STATUS_KEYS, status);
}

/** strings.ts key of the product button, named after where it goes. Null means no button. */
export function productLinkKey(url: string | null): 'products.viewRepo' | 'products.view' | null {
  if (!url || !URL.canParse(url)) return null;
  const { protocol, hostname } = new URL(url);
  if (protocol !== 'https:') return null;
  return /^(www\.)?github\.com$/.test(hostname) ? 'products.viewRepo' : 'products.view';
}
