import assert from 'node:assert/strict';
import test from 'node:test';
import { greetingForCountry, nextCountryGreeting } from '../src/data/greetings.js';

test('repeated Canadian flag taps translate the entire greeting and wrap to English', () => {
  const english = nextCountryGreeting('Canada');
  const french = nextCountryGreeting('Canada', english);
  assert.equal(english.text, 'I got one for both of us! Cheers!');
  assert.equal(french.text, 'J\'en ai un pour chacun de nous ! Santé !');
  assert.deepEqual(nextCountryGreeting('Canada', french), english);
});

test('a different flag starts at its own first language rather than retaining the old index', () => {
  const french = greetingForCountry('Belgium', 1);
  const japanese = nextCountryGreeting('Japan', french);
  assert.equal(japanese.code, 'ja');
  assert.equal(japanese.text, 'ふたり分持ってきたよ！乾杯！');
  assert.equal(nextCountryGreeting('Japan', japanese).code, 'en');
});

test('a country with one available language stays on that greeting', () => {
  const english = greetingForCountry('Australia');
  assert.deepEqual(nextCountryGreeting('Australia', english), english);
});

test('Bahamas and Bermuda flags select the available English greeting', () => {
  for (const country of ['Bahamas', 'Bermuda']) {
    const greeting = nextCountryGreeting(country);
    assert.equal(greeting.code, 'en');
    assert.deepEqual(nextCountryGreeting(country, greeting), greeting);
  }
});

test('Japanese and Korean keep native text with romanization, which clears on another language', () => {
  const japanese = nextCountryGreeting('Japan');
  assert.match(japanese.text, /乾杯/);
  assert.equal(japanese.romanization, 'Futari-bun motte kita yo! Kanpai!');
  const korean = nextCountryGreeting('South Korea', japanese);
  assert.match(korean.text, /건배/);
  assert.equal(korean.romanization, 'Uri dureul wihae han janssik gajyeowasseoyo! Geonbae!');
  assert.equal(nextCountryGreeting('France', korean).romanization, undefined);
  assert.equal(nextCountryGreeting('South Korea', korean).romanization, undefined);
});

test('Singapore cycles to Mandarin with pinyin and the US cycles to Spanish', () => {
  const singapore = nextCountryGreeting('Singapore', nextCountryGreeting('Singapore'));
  assert.equal(singapore.code, 'zh');
  assert.equal(singapore.text, '我们一人一杯！干杯！');
  assert.equal(singapore.romanization, 'Wǒmen yì rén yì bēi! Gānbēi!');
  const spanish = nextCountryGreeting('United States', nextCountryGreeting('United States'));
  assert.equal(spanish.code, 'es');
  assert.equal(spanish.text, '¡Tengo uno para cada uno de nosotros! ¡Salud!');
  assert.equal(spanish.romanization, undefined);
});

test('unknown countries and invalid language choices do not silently return English', () => {
  assert.throws(() => greetingForCountry('Unknown'), RangeError);
  assert.throws(() => greetingForCountry('Canada', -1), RangeError);
  assert.throws(() => greetingForCountry('Canada', 2), RangeError);
});
