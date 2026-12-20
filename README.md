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

Deploy with `npx wrangler deploy --keep-vars`. The Worker serves the Vite build from `dist`
and proxies `/api/*` requests to the Firebase Hosting backend. Root-level
static files, including `public/ads.txt` and `public/app-ads.txt`, are served
from the same domain.
The farm application is served from Firebase under `/farm/`; deploy the farm
repository's Firebase Hosting build before routing traffic to that path.
Product information pages live at `/products/the-farm` and
`/products/feathers-and-fluff`; they are distinct from the applications at
`/farm/` and `/feathers-and-fluff/`. Old homepage product and pricing hashes
continue to open the corresponding information pages.
The Worker transparently proxies `/__/auth/*` and `/__/firebase/init.json` to
Firebase's authentication handler. Configure the matching OAuth redirect URI
before using `qklabs.us` as an app's Firebase `authDomain`.

The `/contact-submit` endpoint sends contact form messages to the verified
`qklabs@qklabs.us` destination using Cloudflare Email Sending from
`contact@forms.qklabs.us`. The Worker applies approximate per-IP and total
rate limits per Cloudflare location; the email provider's acceptance does not
guarantee delivery to the inbox. Sending requires the subdomain to remain
onboarded and the destination address verified.
