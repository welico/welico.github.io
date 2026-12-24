// PJ-221 conversion events (owner-confirmed draft, 2026-12-23).
//
// Links opt in with data attributes; one delegated click listener sends the GA4 event via the
// gtag() function defined by the existing GA4 snippet in BaseLayout.astro (that snippet is not
// modified here).
//
//   data-event         contact_email_click | product_click | docs_click
//   data-cta-id        stable string ID per link
//   data-cta-location  hero | nav | product_card | footer | page_body
//   data-topic         (contact_email_click) partnership | general
//   data-product-name  (product_click, optional) e.g. agent_speech_plugin
//
// Privacy: mailto links never send their href, and any e-mail address in the visible link text
// is redacted before it is used as cta_text.

export const CTA_EVENTS = ['contact_email_click', 'product_click', 'docs_click'] as const;
export type CtaEvent = (typeof CTA_EVENTS)[number];

export const CTA_LOCATIONS = ['hero', 'nav', 'product_card', 'footer', 'page_body'] as const;
export const PAGE_LOCALES = ['en', 'ko', 'es', 'zh', 'ja', 'de', 'fr', 'ar', 'hi'] as const;

/** GA4 caps event parameter values at 100 characters. */
const MAX_PARAM_LENGTH = 100;
/** Max time to hold opening the mail client while gtag processes the contact_email_click hit. */
export const MAILTO_TIMEOUT_MS = 400;

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

/** Product slug used for product_name, e.g. "Agent Speech Plugin" -> "agent_speech_plugin". */
export function productSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

/** Visible link text, whitespace-collapsed, with e-mail addresses redacted. */
export function sanitizeCtaText(text: string | null | undefined): string {
  return (text ?? '')
    .replace(EMAIL_RE, '[email]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_PARAM_LENGTH);
}

export function normalizeLocale(lang: string | null | undefined): string {
  const code = (lang ?? '').toLowerCase().split('-')[0];
  return (PAGE_LOCALES as readonly string[]).includes(code) ? code : 'en';
}

/** Minimal shape of an <a> element needed to build event params (keeps this unit-testable). */
export interface CtaLink {
  href: string;
  textContent: string | null;
  getAttribute(name: string): string | null;
}

export interface PageContext {
  pathname: string;
  locale: string;
}

export function isCtaEvent(name: string | null): name is CtaEvent {
  return !!name && (CTA_EVENTS as readonly string[]).includes(name);
}

/** Build [eventName, params] for a tracked link, or null when the link is not tracked. */
export function buildCtaEvent(
  link: CtaLink,
  page: PageContext,
): [CtaEvent, Record<string, string>] | null {
  const event = link.getAttribute('data-event');
  const ctaId = link.getAttribute('data-cta-id');
  if (!isCtaEvent(event) || !ctaId) return null;

  const params: Record<string, string> = {
    cta_id: ctaId,
    cta_text: sanitizeCtaText(link.textContent),
    cta_location: link.getAttribute('data-cta-location') ?? '',
    page_locale: normalizeLocale(page.locale),
  };

  if (event === 'contact_email_click') {
    params.topic = link.getAttribute('data-topic') ?? '';
    params.method = 'mailto';
    // Not `page_path`: gtag reserves that name and turns it into the hit's page path, so it
    // can't be registered as a GA4 custom dimension.
    params.cta_page_path = page.pathname;
  } else {
    const productName = link.getAttribute('data-product-name');
    if (event === 'product_click' && productName) params.product_name = productName;
    params.link_url = link.href.slice(0, MAX_PARAM_LENGTH);
  }
  return [event, params];
}

type Gtag = (command: 'event', name: string, params: Record<string, unknown>) => void;

export function initCtaTracking(win: Window & { gtag?: Gtag } = window): void {
  const doc = win.document;

  function send(event: CtaEvent, params: Record<string, unknown>) {
    if (typeof win.gtag === 'function') win.gtag('event', event, params);
  }

  function handle(e: MouseEvent) {
    const target = e.target as Element | null;
    const link = target?.closest?.('a[data-event]') as HTMLAnchorElement | null;
    if (!link) return;
    const built = buildCtaEvent(link, {
      pathname: win.location.pathname,
      locale: doc.documentElement.lang,
    });
    if (!built) return;
    const [event, params] = built;

    const isMailto = link.protocol === 'mailto:';
    const plainLeftClick =
      e.type === 'click' && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

    if (isMailto && plainLeftClick && !e.defaultPrevented) {
      // Handing off to the mail client can abort in-flight requests in some browsers, so hold
      // it until gtag reports the event was processed, or the timeout passes (e.g. GA blocked).
      // Ordinary page links need no hold: gtag.js flushes queued events with a keepalive
      // request when the page unloads.
      e.preventDefault();
      const destination = link.href;
      let opened = false;
      const open = () => {
        if (opened) return;
        opened = true;
        win.location.href = destination;
      };
      win.setTimeout(open, MAILTO_TIMEOUT_MS);
      send(event, { ...params, event_callback: open, event_timeout: MAILTO_TIMEOUT_MS });
      return;
    }

    if (e.type === 'auxclick' && e.button !== 1) return; // only middle-click (open in new tab)
    send(event, params);
  }

  doc.addEventListener('click', handle);
  doc.addEventListener('auxclick', handle);
}
