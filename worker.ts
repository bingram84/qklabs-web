interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  CONTACT_EMAIL: {
    send(message: {
      to: string;
      from: string;
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
  CONTACT_IP_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  CONTACT_TOTAL_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const FIREBASE_HOSTING_ORIGIN = 'https://gen-lang-client-0588394786.web.app';
const firebaseOrigin = new URL(FIREBASE_HOSTING_ORIGIN);
const firebaseAuthOrigin = new URL('https://gen-lang-client-0588394786.firebaseapp.com');
const coopOrigin = new URL('https://qklabs-the-coop-560395790120.web.app');
const legacyCoopWorker = `
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  await self.clients.claim();
  await self.registration.unregister();
})()));
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && (url.pathname === '/the-coop' || url.pathname.startsWith('/the-coop/'))) {
    url.pathname = '/feathers-and-fluff/' + url.pathname.slice('/the-coop'.length).replace(/^\\/+/, '');
    event.respondWith((async () => {
      if (event.request.method === 'GET' && event.request.mode !== 'navigate') {
        const cached = await caches.match(event.request);
        if (cached) return cached;
      }
      return Response.redirect(url.href, 308);
    })());
  }
});
`;

async function submitContact(request: Request, env: WorkerEnv): Promise<Response> {
  const respond = (error: string, status: number) => Response.json({ error }, { status });
  if (request.method !== 'POST') return respond('Method not allowed.', 405);
  if (request.headers.get('origin') !== new URL(request.url).origin) return respond('Invalid request origin.', 403);
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) {
    return respond('Expected JSON.', 415);
  }

  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return respond('Unable to verify request.', 403);
  try {
    const [perIp, total] = await Promise.all([
      env.CONTACT_IP_LIMIT.limit({ key: ip }),
      env.CONTACT_TOTAL_LIMIT.limit({ key: 'contact' }),
    ]);
    if (!perIp.success || !total.success) return respond('Too many requests. Please try again later.', 429);
  } catch (error) {
    console.error('Contact rate limit failed:', error);
    return respond('Unable to send your message. Please email us directly.', 503);
  }

  const maxBytes = 16384;
  const reader = request.body?.getReader();
  if (!reader) return respond('Message is required.', 400);
  let bytes = 0;
  let body = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return respond('Message is too large.', 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch (error) {
    console.error('Failed to read contact request:', error);
    return respond('Unable to read your message.', 400);
  }

  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return respond('Invalid JSON.', 400);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return respond('Invalid message.', 400);
  const fields = data as Record<string, unknown>;
  const readField = (key: string, max: number): string | null => {
    const value = fields[key];
    if (typeof value !== 'string' || value.length > max) return null;
    return value.trim();
  };
  const name = readField('name', 100);
  const email = readField('email', 254);
  const organization = readField('organization', 150);
  const category = readField('category', 30);
  const urgency = readField('urgency', 20);
  const app = readField('app', 150);
  const message = readField('message', 5000);
  if (!name || !email || organization === null || !category || !urgency || !app || !message ||
      message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !['bug_report', 'feature_request', 'design_inquiry', 'general_support', 'deletion_request'].includes(category) ||
      !['low', 'normal', 'high', 'critical'].includes(urgency)) {
    return respond('Please check your information and try again.', 400);
  }
  if ([name, email, organization, app].some(value => /[\r\n\x00-\x1f\x7f]/.test(value))) {
    return respond('Please check your information and try again.', 400);
  }

  try {
    await env.CONTACT_EMAIL.send({
      from: 'contact@forms.qklabs.us',
      to: 'qklabs@qklabs.us',
      replyTo: email,
      subject: category === 'deletion_request' ? 'QK Labs account or data deletion request' : 'New QK Labs contact form message',
      text: `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'Not provided'}\nProduct: ${app}\nCategory: ${category}\nUrgency: ${urgency}\n\nMessage:\n${message}`,
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error('Contact email sending failed:', error);
    return respond('Unable to send your message. Please try again or email us directly.', 503);
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const requestUrl = new URL(request.url);
    if (requestUrl.pathname === '/contact-submit') {
      return submitContact(request, env);
    }
    if (requestUrl.pathname === '/farm') {
      requestUrl.pathname = '/farm/';
      return Response.redirect(requestUrl.toString(), 308);
    }
    if (requestUrl.pathname === '/the-coop/sw.js') {
      return new Response(legacyCoopWorker, {
        headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    if (requestUrl.pathname === '/the-coop' || requestUrl.pathname.startsWith('/the-coop/')) {
      requestUrl.pathname = '/feathers-and-fluff/' + requestUrl.pathname.slice('/the-coop'.length).replace(/^\/+/, '');
      return Response.redirect(requestUrl.toString(), 308);
    }
    if (requestUrl.pathname === '/feathers-and-fluff') {
      requestUrl.pathname = '/feathers-and-fluff/';
      return Response.redirect(requestUrl.toString(), 308);
    }

    if (requestUrl.pathname.startsWith('/feathers-and-fluff/')) {
      const coopUrl = new URL(request.url);
      coopUrl.protocol = coopOrigin.protocol;
      coopUrl.host = coopOrigin.host;
      const coopRequest = new Request(coopUrl, request);
      if (requestUrl.pathname === '/feathers-and-fluff/sw.js') {
        const response = await fetch(new Request(coopRequest, { cache: 'no-store' }));
        const headers = new Headers(response.headers);
        headers.set('Cache-Control', 'no-store');
        return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
      }
      return fetch(coopRequest);
    }

    if (requestUrl.pathname === '/__/auth' || requestUrl.pathname.startsWith('/__/auth/') ||
        requestUrl.pathname === '/__/firebase/init.json') {
      const authUrl = new URL(request.url);
      authUrl.protocol = firebaseAuthOrigin.protocol;
      authUrl.host = firebaseAuthOrigin.host;
      const response = await fetch(new Request(new Request(authUrl, request), { redirect: 'manual' }));
      const headers = new Headers(response.headers);
      headers.append('Cache-Control', 'no-transform');
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }

    if (requestUrl.pathname === '/api' || requestUrl.pathname.startsWith('/api/') ||
        requestUrl.pathname.startsWith('/farm/')) {
      const firebaseUrl = new URL(request.url);
      firebaseUrl.protocol = firebaseOrigin.protocol;
      firebaseUrl.host = firebaseOrigin.host;
      return fetch(new Request(firebaseUrl, request));
    }

    if (requestUrl.pathname === '/') {
      requestUrl.pathname = '/index.html';
      return env.ASSETS.fetch(new Request(requestUrl, request));
    }
    return env.ASSETS.fetch(request);
  },
};
