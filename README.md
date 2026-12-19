# QK Labs Website

The QK Labs website is a Vite/React application deployed as a Cloudflare Worker
with static assets.

## Development

```sh
npm install
npm run dev
npm run lint
npm run build
```

## Deployment

Deploy with `npx wrangler deploy`. The Worker serves the Vite build from `dist`
and proxies `/api/*` requests to the Firebase Hosting backend. Root-level
static files, including `public/app-ads.txt`, are served from the same domain.
The Worker transparently proxies `/__/auth/*` and `/__/firebase/init.json` to
Firebase's authentication handler. Configure the matching OAuth redirect URI
before using `qklabs.us` as an app's Firebase `authDomain`.
