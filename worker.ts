interface WorkerEnv {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const FIREBASE_HOSTING_ORIGIN = 'https://gen-lang-client-0588394786.web.app';
const firebaseOrigin = new URL(FIREBASE_HOSTING_ORIGIN);

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const requestUrl = new URL(request.url);
    if (requestUrl.pathname !== '/api' && !requestUrl.pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    const firebaseUrl = new URL(request.url);
    firebaseUrl.protocol = firebaseOrigin.protocol;
    firebaseUrl.host = firebaseOrigin.host;
    return fetch(new Request(firebaseUrl, request));
  },
};
