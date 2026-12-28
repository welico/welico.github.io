import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENGLISH_ONLY_KEYS, dictionaries } from '../i18n/strings.ts';

const { en, ...translations } = dictionaries;
const required = Object.keys(en).filter((key) => !ENGLISH_ONLY_KEYS.includes(key)).sort();

for (const [lang, dict] of Object.entries(translations)) {
  test(`${lang} translates every required key`, () => {
    assert.deepEqual(Object.keys(dict).sort(), required);
    assert.deepEqual(Object.keys(dict).filter((key) => !dict[key].trim()), []);
  });

  test(`${lang} keeps email addresses and brand names`, () => {
    const kept = (text: string) => (text.match(/\S+@\S+|Welico(?: LLC)?|Google Analytics|Microsoft Clarity/g) ?? []).sort();
    for (const key of required) assert.deepEqual([...new Set(kept(dict[key]))], [...new Set(kept(en[key]))], key);
  });
}
