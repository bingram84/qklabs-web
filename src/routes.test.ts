import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FARM_PAGE, FEATHERS_PAGE, resolveRoute } from './routes';

test('product pages and pricing resolve on direct visits and refreshes', () => {
  assert.deepEqual(resolveRoute(FARM_PAGE, ''), { view: 'farm-management', section: undefined });
  assert.deepEqual(resolveRoute(`${FARM_PAGE}/`, '#pricing'), { view: 'farm-management', section: 'pricing' });
  assert.deepEqual(resolveRoute(FEATHERS_PAGE, ''), { view: 'feathers-and-fluff', section: undefined });
  assert.deepEqual(resolveRoute(`${FEATHERS_PAGE}/`, '#pricing'), { view: 'feathers-and-fluff', section: 'pricing' });
  assert.deepEqual(resolveRoute('/', ''), { view: 'home', section: undefined });
});

test('old homepage product links continue to reach the matching pages', () => {
  assert.deepEqual(resolveRoute('/', '#flagship'), { view: 'farm-management', redirect: FARM_PAGE });
  assert.deepEqual(resolveRoute('/', '#farm-management'), { view: 'farm-management', redirect: FARM_PAGE });
  assert.deepEqual(resolveRoute('/', '#pricing'), { view: 'farm-management', section: 'pricing', redirect: `${FARM_PAGE}#pricing` });
  assert.deepEqual(resolveRoute('/', '#feathers-and-fluff'), { view: 'feathers-and-fluff', redirect: FEATHERS_PAGE });
});

test('contact and privacy links still work from product pages', () => {
  assert.deepEqual(resolveRoute(FEATHERS_PAGE, '#contact'), { view: 'contact' });
  assert.deepEqual(resolveRoute(FARM_PAGE, '#privacy'), { view: 'privacy' });
  assert.deepEqual(resolveRoute('/', '#philosophy'), { view: 'home', section: 'philosophy' });
});
