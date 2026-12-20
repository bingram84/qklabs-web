import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { FeathersAndFluff } from './FeathersAndFluff';

test('pricing shows the available free plan and clearly identifies upcoming paid plans', () => {
  const html = renderToStaticMarkup(<FeathersAndFluff />);

  assert.match(html, /id="pricing"/);
  assert.match(html, /Starter/);
  assert.match(html, /Homestead Plus/);
  assert.match(html, /Commercial Pro/);
  assert.match(html, /\$0/);
  assert.match(html, /\$9\.99/);
  assert.match(html, /\$14\.99/);
  assert.match(html, /cannot be purchased until billing is ready/);
  assert.equal((html.match(/Paid plan coming soon/g) ?? []).length, 2);
  assert.match(html, /href="\/feathers-and-fluff\/"[^>]*>Get started free/);
});
