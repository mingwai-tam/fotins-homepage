# Fotins Homepage

Static corporate website for **Fotins Consulting Limited**, built with [Astro](https://astro.build/) and configured for hosting on **Cloudflare** (Workers Static Assets or Cloudflare Pages).

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static output is generated in `dist/`.

## Deploy to Cloudflare

### Option 1: Cloudflare Workers (Static Assets via Wrangler)

Uses the included `wrangler.jsonc`:

```bash
npx wrangler login
npm run deploy
```

### Option 2: Cloudflare Pages (Git Integration)

1. Connect this GitHub repository in the Cloudflare Dashboard (**Workers & Pages** → **Create** → **Pages**).
2. Set **Framework preset** to **Astro**.
3. **Build command**: `npm run build`
4. **Build output directory**: `dist`

## Customizing Background Color

Update `--color-cover-bg` in `src/styles/global.css`.
