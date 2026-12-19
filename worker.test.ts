import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker';

test('proxies Firebase authentication requests without redirecting the browser', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    assert.equal(input.url, 'https://gen-lang-client-0588394786.firebaseapp.com/__/auth/handler?state=example');
    assert.equal(input.method, 'POST');
    assert.equal(input.redirect, 'manual');
    assert.equal(await input.text(), 'example');
    return new Response('firebase helper', { status: 201 });
  });
  const assets = mock.fn(async () => new Response('website asset'));
  try {
    const response = await worker.fetch(new Request('https://qklabs.us/__/auth/handler?state=example', {
      method: 'POST',
      body: 'example',
    }), { ASSETS: { fetch: assets } });
    assert.equal(response.status, 201);
    assert.equal(await response.text(), 'firebase helper');
    assert.match(response.headers.get('cache-control') || '', /no-transform/);
    assert.equal(firebaseFetch.mock.calls.length, 1);
    assert.equal(assets.mock.calls.length, 0);

    await worker.fetch(new Request('https://qklabs.us/__/authentic'), { ASSETS: { fetch: assets } });
    assert.equal(assets.mock.calls.length, 1);
  } finally {
    firebaseFetch.mock.restore();
  }
});

test('proxies the Firebase initialization file without capturing unrelated paths', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    assert.equal(input.url, 'https://gen-lang-client-0588394786.firebaseapp.com/__/firebase/init.json');
    return new Response('{}', { headers: { 'cache-control': 'no-store' } });
  });
  const assets = mock.fn(async () => new Response('website asset'));
  try {
    const response = await worker.fetch(new Request('https://qklabs.us/__/firebase/init.json'), { ASSETS: { fetch: assets } });
    assert.equal(await response.text(), '{}');
    assert.match(response.headers.get('cache-control') || '', /no-store/);
    assert.match(response.headers.get('cache-control') || '', /no-transform/);
    assert.equal(firebaseFetch.mock.calls.length, 1);
    await worker.fetch(new Request('https://qklabs.us/__/firebase/other'), { ASSETS: { fetch: assets } });
    assert.equal(assets.mock.calls.length, 1);
  } finally {
    firebaseFetch.mock.restore();
  }
});
