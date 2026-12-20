import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import worker from './worker';

function createEnv(assets: (request: Request) => Promise<Response> = async () => new Response('asset')) {
  return {
    ASSETS: { fetch: assets },
    CONTACT_EMAIL: { send: mock.fn(async (_message: { to: string; from: string; replyTo: string; subject: string; text: string }) => ({ messageId: 'test' })) },
    CONTACT_IP_LIMIT: { limit: mock.fn(async (_options: { key: string }) => ({ success: true })) },
    CONTACT_TOTAL_LIMIT: { limit: mock.fn(async (_options: { key: string }) => ({ success: true })) },
  };
}

const contact = {
  name: 'Test Sender',
  email: 'sender@example.com',
  organization: 'Test Farm',
  category: 'bug_report',
  urgency: 'normal',
  app: 'QK Farm Management: General',
  message: 'A test contact message.',
};

function contactRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://qklabs.us/contact-submit', {
    method: 'POST',
    headers: {
      origin: 'https://qklabs.us',
      'content-type': 'application/json',
      'CF-Connecting-IP': '192.0.2.1',
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

test('routes farm and API requests to Firebase without disturbing website assets', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    return new Response(new URL(input.url).pathname);
  });

  const assets = mock.fn(async (request: Request) => new Response(new URL(request.url).pathname));
  const env = createEnv(assets);
  try {
    const redirect = await worker.fetch(new Request('https://qklabs.us/farm?x=1'), env);
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get('location'), 'https://qklabs.us/farm/?x=1');
    assert.equal(await (await worker.fetch(new Request('https://qklabs.us/farm/assets/app.js'), env)).text(), '/farm/assets/app.js');
    assert.equal(await (await worker.fetch(new Request('https://qklabs.us/api/test'), env)).text(), '/api/test');
    assert.equal(await (await worker.fetch(new Request('https://qklabs.us/'), env)).text(), '/index.html');
    assert.equal(await (await worker.fetch(new Request('https://qklabs.us/app-ads.txt'), env)).text(), '/app-ads.txt');
    assert.equal(firebaseFetch.mock.calls.length, 2);
    assert.equal(assets.mock.calls.length, 2);
  } finally {
    firebaseFetch.mock.restore();
  }
});

test('product information paths remain website assets, not app proxies', async () => {
  const assets = mock.fn(async (request: Request) => new Response(new URL(request.url).pathname));
  const env = createEnv(assets);
  for (const path of ['/products/the-farm', '/products/feathers-and-fluff']) {
    const response = await worker.fetch(new Request(`https://qklabs.us${path}`), env);
    assert.equal(await response.text(), path);
  }
  assert.equal(assets.mock.calls.length, 2);
});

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
    }), createEnv(assets));
    assert.equal(response.status, 201);
    assert.equal(await response.text(), 'firebase helper');
    assert.match(response.headers.get('cache-control') || '', /no-transform/);
    assert.equal(firebaseFetch.mock.calls.length, 1);
    assert.equal(assets.mock.calls.length, 0);

    await worker.fetch(new Request('https://qklabs.us/__/authentic'), createEnv(assets));
    assert.equal(assets.mock.calls.length, 1);
  } finally {
    firebaseFetch.mock.restore();
  }
});

test('redirects old Coop links and routes Feathers and Fluff to its dedicated hosting site', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    assert.equal(input.url, 'https://qklabs-the-coop-560395790120.web.app/feathers-and-fluff/assets/app.js?x=1');
    return new Response('coop asset');
  });
  const assets = mock.fn(async () => new Response('website asset'));
  try {
    const redirect = await worker.fetch(new Request('https://qklabs.us/the-coop?x=1'), createEnv(assets));
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get('location'), 'https://qklabs.us/feathers-and-fluff/?x=1');
    const oldAsset = await worker.fetch(new Request('https://qklabs.us/the-coop/assets/app.js?x=1'), createEnv(assets));
    assert.equal(oldAsset.headers.get('location'), 'https://qklabs.us/feathers-and-fluff/assets/app.js?x=1');
    const migration = await worker.fetch(new Request('https://qklabs.us/the-coop/sw.js'), createEnv(assets));
    assert.equal(migration.status, 200);
    assert.match(migration.headers.get('content-type') || '', /javascript/);
    assert.match(await migration.text(), /self\.registration\.unregister/);
    const canonical = await worker.fetch(new Request('https://qklabs.us/feathers-and-fluff?x=1'), createEnv(assets));
    assert.equal(canonical.headers.get('location'), 'https://qklabs.us/feathers-and-fluff/?x=1');
    const response = await worker.fetch(new Request('https://qklabs.us/feathers-and-fluff/assets/app.js?x=1'), createEnv(assets));
    assert.equal(await response.text(), 'coop asset');
    await worker.fetch(new Request('https://qklabs.us/the-cooper'), createEnv(assets));
    assert.equal(firebaseFetch.mock.calls.length, 1);
    assert.equal(assets.mock.calls.length, 1);
  } finally {
    firebaseFetch.mock.restore();
  }
});

test('fetches the Feathers and Fluff service worker without caching', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    assert.equal(input.url, 'https://qklabs-the-coop-560395790120.web.app/feathers-and-fluff/sw.js');
    assert.equal(input.cache, 'no-store');
    return new Response('service worker', { headers: { 'cache-control': 'max-age=3600', 'content-type': 'text/javascript' } });
  });
  try {
    const response = await worker.fetch(new Request('https://qklabs.us/feathers-and-fluff/sw.js'), createEnv());
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.equal(response.headers.get('content-type'), 'text/javascript');
    assert.equal(await response.text(), 'service worker');
  } finally {
    firebaseFetch.mock.restore();
  }
});

test('old PWA migration preserves open sessions and cached assets until navigation', async () => {
  const migration = await worker.fetch(new Request('https://qklabs.us/the-coop/sw.js'), createEnv());
  type Event = {
    request: { url: string; method: string; mode: string };
    waitUntil: (promise: Promise<unknown>) => void;
    respondWith: (promise: Promise<Response>) => void;
  };
  const handlers: Record<string, (event: Event) => void> = {};
  const claim = mock.fn(async () => {});
  const unregister = mock.fn(async () => true);
  const skipWaiting = mock.fn(async () => {});
  const cached = new Response('old cached asset');
  runInNewContext(await migration.text(), {
    URL, Response,
    caches: { match: async (request: Event['request']) => request.url.endsWith('old.js') ? cached : undefined },
    self: {
      location: { origin: 'https://qklabs.us' },
      addEventListener: (name: string, handler: (event: Event) => void) => { handlers[name] = handler; },
      skipWaiting,
      clients: { claim },
      registration: { unregister },
    },
  });
  let pending: Promise<unknown> = Promise.resolve();
  const event: Event = {
    request: { url: 'https://qklabs.us/the-coop/', method: 'GET', mode: 'navigate' },
    waitUntil: promise => { pending = promise; },
    respondWith: promise => { pending = promise; },
  };
  handlers.install(event);
  await pending;
  handlers.activate(event);
  await pending;
  assert.equal(skipWaiting.mock.calls.length, 1);
  assert.equal(claim.mock.calls.length, 1);
  assert.equal(unregister.mock.calls.length, 1);

  event.request = { url: 'https://qklabs.us/the-coop/assets/old.js', method: 'GET', mode: 'same-origin' };
  handlers.fetch(event);
  assert.equal(await (await pending as Response).text(), 'old cached asset');
  event.request = { url: 'https://qklabs.us/the-coop/?farm=1', method: 'GET', mode: 'navigate' };
  handlers.fetch(event);
  const redirected = await pending as Response;
  assert.equal(redirected.status, 308);
  assert.equal(redirected.headers.get('location'), 'https://qklabs.us/feathers-and-fluff/?farm=1');
});

test('proxies the Firebase initialization file without capturing unrelated paths', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    assert.equal(input.url, 'https://gen-lang-client-0588394786.firebaseapp.com/__/firebase/init.json');
    return new Response('{}', { headers: { 'cache-control': 'no-store' } });
  });
  const assets = mock.fn(async () => new Response('website asset'));
  try {
    const response = await worker.fetch(new Request('https://qklabs.us/__/firebase/init.json'), createEnv(assets));
    assert.equal(await response.text(), '{}');
    assert.match(response.headers.get('cache-control') || '', /no-store/);
    assert.match(response.headers.get('cache-control') || '', /no-transform/);
    assert.equal(firebaseFetch.mock.calls.length, 1);
    await worker.fetch(new Request('https://qklabs.us/__/firebase/other'), createEnv(assets));
    assert.equal(assets.mock.calls.length, 1);
  } finally {
    firebaseFetch.mock.restore();
  }
});

test('sends validated contact details to the fixed destination with a reply address', async () => {
  const env = createEnv();
  const response = await worker.fetch(contactRequest(contact), env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(env.CONTACT_EMAIL.send.mock.calls.length, 1);
  const sent = env.CONTACT_EMAIL.send.mock.calls[0].arguments[0];
  assert.equal(sent.to, 'qklabs@qklabs.us');
  assert.equal(sent.from, 'contact@forms.qklabs.us');
  assert.equal(sent.replyTo, contact.email);
  for (const value of Object.values(contact)) assert.ok(sent.text.includes(value));
});

test('identifies Feathers and Fluff account or data deletion requests in the delivered message', async () => {
  const env = createEnv();
  const request = { ...contact, category: 'deletion_request', app: 'Feathers and Fluff' };
  const response = await worker.fetch(contactRequest(request), env);
  assert.equal(response.status, 200);
  const sent = env.CONTACT_EMAIL.send.mock.calls[0].arguments[0];
  assert.equal(sent.subject, 'QK Labs account or data deletion request');
  assert.match(sent.text, /Product: Feathers and Fluff/);
  assert.match(sent.text, /Category: deletion_request/);
});

test('rejects invalid, oversized, and cross-origin submissions without sending', async () => {
  const env = createEnv();
  for (const input of [
    { ...contact, email: 'bad-address' },
    { ...contact, email: 'user@example.com\r\nBcc: other@example.com' },
    { ...contact, message: 'short' },
    { ...contact, category: 'unknown' },
    { ...contact, organization: undefined },
  ]) {
    assert.equal((await worker.fetch(contactRequest(input), env)).status, 400);
  }
  assert.equal((await worker.fetch(contactRequest({ ...contact, message: 'x'.repeat(17000) }), env)).status, 413);
  assert.equal((await worker.fetch(contactRequest(contact, { origin: 'https://example.com' }), env)).status, 403);
  assert.equal((await worker.fetch(new Request('https://qklabs.us/contact-submit'), env)).status, 405);
  assert.equal(env.CONTACT_EMAIL.send.mock.calls.length, 0);
});

test('reports rate limits and provider failures without claiming success', async () => {
  const limited = createEnv();
  limited.CONTACT_IP_LIMIT.limit.mock.mockImplementation(async () => ({ success: false }));
  assert.equal((await worker.fetch(contactRequest(contact), limited)).status, 429);
  assert.equal(limited.CONTACT_EMAIL.send.mock.calls.length, 0);

  const failed = createEnv();
  failed.CONTACT_EMAIL.send.mock.mockImplementation(async () => { throw new Error('test provider failure'); });
  const response = await worker.fetch(contactRequest(contact), failed);
  assert.equal(response.status, 503);
  assert.ok((await response.json() as { error: string }).error);
});
