import assert from 'node:assert/strict';
import test from 'node:test';
import { breweriesInCity, breweryCityLocation } from '../src/data/breweryCity.js';

const chosen = { id: 'one', city: 'Calgary', state_province: 'Alberta', country: 'Canada', brewery_type: 'micro' };

test('city lookup requires a nonblank city, region, and country', () => {
  assert.deepEqual(breweryCityLocation({ ...chosen, city: ' Calgary ' }), { city: 'Calgary', region: 'Alberta', country: 'Canada' });
  assert.equal(breweryCityLocation({ ...chosen, state_province: '  ' }), null);
  assert.equal(breweryCityLocation(null), null);
});

test('city results exclude partial location matches and closed breweries', () => {
  const location = breweryCityLocation(chosen);
  const other = { ...chosen, id: 'two', city: 'CALGARY' };
  const partial = { ...chosen, id: 'three', city: 'New Calgary' };
  const closed = { ...chosen, id: 'four', brewery_type: 'closed' };
  const differentRegion = { ...chosen, id: 'five', state_province: 'Ontario' };
  assert.deepEqual(breweriesInCity([chosen, other, partial, closed, differentRegion], chosen, location), [chosen, other]);
});

test('city results retain the chosen brewery when the API omits it', () => {
  assert.deepEqual(breweriesInCity([], chosen, breweryCityLocation(chosen)), [chosen]);
});

test('missing IDs do not identify different breweries as the same', () => {
  const selected = { ...chosen, id: undefined };
  const other = { ...chosen, id: undefined, name: 'Another brewery' };
  assert.deepEqual(breweriesInCity([other], selected, breweryCityLocation(selected)), [selected, other]);
});
