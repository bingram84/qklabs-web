interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const FIREBASE_HOSTING_ORIGIN = 'https://gen-lang-client-0588394786.web.app';
const firebaseOrigin = new URL(FIREBASE_HOSTING_ORIGIN);
const firebaseAuthOrigin = new URL('https://gen-lang-client-0588394786.firebaseapp.com');

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const requestUrl = new URL(request.url);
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

    if (requestUrl.pathname !== '/api' && !requestUrl.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    const firebaseUrl = new URL(request.url);
    firebaseUrl.protocol = firebaseOrigin.protocol;
    firebaseUrl.host = firebaseOrigin.host;
    return fetch(new Request(firebaseUrl, request));
  },
};
