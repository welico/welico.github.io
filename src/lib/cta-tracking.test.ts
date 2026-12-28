// Unit tests for the PJ-221 GA4 event builder. Run: npm test (Node >= 22.18 strips TS types).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCtaEvent, normalizeLocale, productSlug, sanitizeCtaText, type CtaLink } from './cta-tracking.ts';

function link(href: string, text: string, attrs: Record<string, string>): CtaLink {
  return { href, textContent: text, getAttribute: (n) => attrs[n] ?? null };
}

test('productSlug matches the PJ-221 product_name values', () => {
  assert.equal(productSlug('Agent Speech Plugin'), 'agent_speech_plugin');
  assert.equal(productSlug('Obsidian Repository Navigator'), 'obsidian_repository_navigator');
  assert.equal(productSlug('Obsidian Split Translator'), 'obsidian_split_translator');
});

test('sanitizeCtaText redacts e-mail addresses and collapses whitespace', () => {
  assert.equal(sanitizeCtaText('Get in touch — mail+hello@welico.com'), 'Get in touch — [email]');
  assert.equal(sanitizeCtaText('\n  mail+contact@welico.com \n'), '[email]');
  assert.equal(sanitizeCtaText('x'.repeat(150)).length, 100);
});

test('normalizeLocale keeps supported locales and falls back to en', () => {
  assert.equal(normalizeLocale('ar'), 'ar');
  assert.equal(normalizeLocale('zh-CN'), 'zh');
  assert.equal(normalizeLocale(''), 'en');
  assert.equal(normalizeLocale('pt'), 'en');
});

test('contact_email_click sends topic/method/page_path and no e-mail address', () => {
  const built = buildCtaEvent(
    link('mailto:mail+hello@welico.com', 'Get in touch — mail+hello@welico.com', {
      'data-event': 'contact_email_click',
      'data-cta-id': 'business_partnership_email',
      'data-cta-location': 'page_body',
      'data-topic': 'partnership',
    }),
    { pathname: '/ko/business', locale: 'ko' },
  );
  assert.deepEqual(built, [
    'contact_email_click',
    {
      cta_id: 'business_partnership_email',
      cta_text: 'Get in touch — [email]',
      cta_location: 'page_body',
      page_locale: 'ko',
      topic: 'partnership',
      method: 'mailto',
      page_path: '/ko/business',
    },
  ]);
  assert.ok(!JSON.stringify(built).includes('@'));
});

test('product_click includes product_name only when set', () => {
  const card = buildCtaEvent(
    link('https://github.com/welico/agent-speech-claude-code', ' View repository ', {
      'data-event': 'product_click',
      'data-cta-id': 'home_product_card_agent_speech_plugin',
      'data-cta-location': 'product_card',
      'data-product-name': 'agent_speech_plugin',
    }),
    { pathname: '/', locale: 'en' },
  );
  assert.equal(card?.[1].product_name, 'agent_speech_plugin');
  assert.equal(card?.[1].link_url, 'https://github.com/welico/agent-speech-claude-code');
  assert.equal(card?.[1].cta_text, 'View repository');

  const nav = buildCtaEvent(
    link('https://www.welico.com/ja/products', '製品', {
      'data-event': 'product_click',
      'data-cta-id': 'nav_products',
      'data-cta-location': 'nav',
    }),
    { pathname: '/ja', locale: 'ja' },
  );
  assert.equal(nav?.[0], 'product_click');
  assert.ok(!('product_name' in nav![1]));
  assert.ok(!('page_path' in nav![1]));
});

test('docs_click sends link_url; untracked or unknown events return null', () => {
  const docs = buildCtaEvent(
    link('https://docs.welico.com/', 'Docs', { 'data-event': 'docs_click', 'data-cta-id': 'footer_docs', 'data-cta-location': 'footer' }),
    { pathname: '/', locale: 'en' },
  );
  assert.deepEqual(docs, [
    'docs_click',
    { cta_id: 'footer_docs', cta_text: 'Docs', cta_location: 'footer', page_locale: 'en', link_url: 'https://docs.welico.com/' },
  ]);
  assert.equal(buildCtaEvent(link('/x', 'x', { 'data-event': 'pricing_click', 'data-cta-id': 'a' }), { pathname: '/', locale: 'en' }), null);
  assert.equal(buildCtaEvent(link('/x', 'x', { 'data-event': 'docs_click' }), { pathname: '/', locale: 'en' }), null);
});
