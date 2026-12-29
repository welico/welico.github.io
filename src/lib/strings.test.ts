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

test('word joiners stay in home.title, the only key whose page title strips them', () => {
  for (const [lang, dict] of Object.entries(dictionaries))
    assert.deepEqual(Object.keys(dict).filter((key) => key !== 'home.title' && dict[key].includes('\u2060')), [], lang);
  assert.equal(dictionaries.zh['home.title'].replaceAll('\u2060', ''), '我们打造人们真正会持续使用的产品。');
});
