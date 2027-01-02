import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

test('product descriptions declare English on every home and products page', () => {
  execFileSync('npm', ['run', 'build'], {
    env: { ...process.env, NOTION_TOKEN: 'fixture-only', NOTION_DATABASE_ID: '',
      NOTION_PRODUCTS_DATABASE_ID: 'fixture-products',
      NODE_OPTIONS: `--import=${resolve('tests/fixtures/notion-products.mjs')}` },
    stdio: 'pipe',
  });
  for (const locale of ['', 'ko/', 'ja/', 'zh/', 'hi/', 'ar/', 'es/', 'fr/', 'de/']) {
    for (const page of ['', 'products/']) {
      const file = `dist/${locale}${page}index.html`;
      const html = readFileSync(file, 'utf8');
      const paragraph = html.match(/<p\b[^>]*>\s*(?:<bdi\b[^>]*>)?English fixture description\.(?:<\/bdi>)?\s*<\/p>/);
      assert.ok(paragraph, `fixture description missing: ${file}`);
      assert.match(paragraph[0], /<p\b[^>]*\blang="en"/, `description must declare English: ${file}`);
    }
  }
});
