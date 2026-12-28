import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STATUS_KEYS, isPublicStatus, productLinkKey } from './product-display.ts';
import { t } from '../i18n/strings.ts';

test('only Launched, MVP Ready and Building products are public', () => {
  assert.deepEqual(['Launched', 'MVP Ready', 'Building', 'Idea', 'Paused', '', 'toString'].map(isPublicStatus),
    [true, true, true, false, false, false, false]);
});

test('badges never show the internal Notion status', () => {
  assert.deepEqual(Object.values(STATUS_KEYS).map((key) => t('en', key)),
    ['Released', 'Early version', 'In development']);
});

test('product button is named after its destination, and hidden without a usable URL', () => {
  assert.equal(productLinkKey('https://github.com/welico/agent-speech-claude-code'), 'products.viewRepo');
  assert.equal(productLinkKey('https://www.example.com/product'), 'products.view');
  assert.equal(productLinkKey('https://github.com.example.com/x'), 'products.view');
  for (const url of [null, '', 'not a url', 'http://example.com', 'javascript:alert(1)']) assert.equal(productLinkKey(url), null);
});
