# Axis

A new way to organize your inbox: AI triage for Portuguese insurance brokers.

The site opens on a welcome screen. **Show demo** deals a random 40 of the 160 made-up client emails in `public/emails.js` (a new 40 on every visit, at no API cost). Press **Analyze inbox**, a timer runs, and Claude sorts every client email into categories, rates its urgency (`!` low, `!!` medium, `!!!` high), pulls out the key details, lists what's still missing and drafts a reply in European Portuguese for the broker to approve.

## How it's built

```
public/index.html   the whole app (HTML, CSS, JS in one file)
public/emails.js    the 160 demo emails
api/claude.js       server function: adds the API key and calls Claude
vercel.json         gives the function up to 300 s to answer
.env.example        the one setting you need: ANTHROPIC_API_KEY
```

The browser never sees the API key. It calls `/api/claude`, and that function reads the key from an environment variable on the server.

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import this repo. Leave every setting as it is (Framework: **Other**) and press **Deploy**.
2. Create an API key at [console.anthropic.com](https://console.anthropic.com) → API Keys, and add some credit.
3. In Vercel: **Project → Settings → Environment Variables** → add `ANTHROPIC_API_KEY` with your key (all environments) → Save.
4. **Deployments → ⋯ on the latest → Redeploy.** The site now works.

Each visitor can run 10 analyses per hour (draft replies have their own limit). For an exact limit across all of Vercel's servers, add a free Upstash Redis database from the Vercel Marketplace (Storage → Upstash); the function picks up its environment variables automatically. Without it, the limit is counted per server.

Recommended: set a monthly spend limit in the Anthropic console. The site is public, so anyone with the link can press Analyze.

## Run it on your computer (optional)

```
npm i -g vercel
vercel dev
```

Put your key in `.env.local` (copy `.env.example`) first.
