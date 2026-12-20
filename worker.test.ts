import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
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

test('routes The Coop to its dedicated hosting site without capturing neighboring paths', async () => {
  const firebaseFetch = mock.method(globalThis, 'fetch', async (input: RequestInfo | URL) => {
    assert.ok(input instanceof Request);
    assert.equal(input.url, 'https://qklabs-the-coop-560395790120.web.app/the-coop/assets/app.js?x=1');
    return new Response('coop asset');
  });
  const assets = mock.fn(async () => new Response('website asset'));
  try {
    const redirect = await worker.fetch(new Request('https://qklabs.us/the-coop?x=1'), createEnv(assets));
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get('location'), 'https://qklabs.us/the-coop/?x=1');
    const response = await worker.fetch(new Request('https://qklabs.us/the-coop/assets/app.js?x=1'), createEnv(assets));
    assert.equal(await response.text(), 'coop asset');
    await worker.fetch(new Request('https://qklabs.us/the-cooper'), createEnv(assets));
    assert.equal(firebaseFetch.mock.calls.length, 1);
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
