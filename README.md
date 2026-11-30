# Qingwen Bu — Academic Homepage

Modern, Swiss-minimal academic personal webpage for **Qingwen Bu** built with **React + Vite + TypeScript + Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content (10-Second Edits)

All profile data, telemetry metrics, research lineage graph nodes/edges, data pyramid works, publications, BibTeX entries, research vision, experience, and honors live in a single file:

- `src/data/profile.ts`

### Optional Swaps
- **Portrait Photo**: Replace `public/images/avatar.jpg` with any square photo.
- **CV PDF Link**: Place your CV PDF at `public/cv.pdf` and set `PROFILE.links.cv = './cv.pdf'` in `src/data/profile.ts`.

## Auto-Updating Live Metrics (GitHub Stars, Hugging Face, Google Scholar)

Live metrics are stored in `src/data/metrics.json` and refreshed by `scripts/update-metrics.mjs`:

```bash
# Refresh GitHub Stars + Hugging Face downloads locally (preserves cached Scholar citations)
npm run update-metrics

# Include Google Scholar citations via SerpAPI
SERPAPI_API_KEY="your_key" npm run update-metrics
```

## Deploy to GitHub Pages (`retsuh-bqw.github.io`)

1. Push this directory to your `retsuh-bqw.github.io` repository on branch `main`.
2. In GitHub repo **Settings → Pages → Source**, select **GitHub Actions**.
3. *(For automatic Google Scholar citation updates)* Go to **Settings → Secrets and variables → Actions → New repository secret**, add:
   - Name: `SERPAPI_API_KEY`
   - Value: your [SerpAPI](https://serpapi.com/) key (free tier covers 100 searches/month; the weekly cron uses ~4/month).
4. `.github/workflows/deploy.yml` automatically fetches the latest metrics and redeploys on every push to `main` and every **Monday at 02:00 UTC** (10:00 Beijing Time).

