#!/usr/bin/env node
/**
 * Auto-updates src/data/metrics.json from:
 *  1. GitHub REST API (repo star counts; uses GITHUB_TOKEN if provided)
 *  2. Hugging Face Hub API (AgiBotWorld dataset + qwbu model downloads)
 *  3. SerpAPI Google Scholar Author API (uses SERPAPI_API_KEY if provided)
 *
 * Safe by design: preserves existing cached numbers whenever an API is
 * unavailable, rate-limited, or an optional secret (SERPAPI_API_KEY) is unset.
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const METRICS_PATH = path.resolve(__dirname, '../src/data/metrics.json')

const SCHOLAR_AUTHOR_ID = '-JCRysgAAAAJ'

const GITHUB_REPOS = [
  { id: 'agibot-world', repo: 'OpenDriveLab/AgiBot-World', core: true },
  { id: 'univla', repo: 'OpenDriveLab/UniVLA', core: true },
  { id: 'wholebodyvla', repo: 'OpenDriveLab/WholebodyVLA', core: true },
  { id: 'robodual', repo: 'OpenDriveLab/RoboDual', core: true },
  { id: 'clover', repo: 'OpenDriveLab/CLOVER', core: true },
  { id: 'mpi', repo: 'OpenDriveLab/MPI', core: true },
  { id: 'elm', repo: 'OpenDriveLab/ELM', core: true },
  { id: 'srformer', repo: 'retsuh-bqw/SRFormer-Text-Det', core: true },
  {
    id: 'frequency-bias',
    repo: 'retsuh-bqw/ICCV23-Towards-Building-More-Robust-Models-with-Frequency-Bias',
    core: true,
  },
  { id: 'ams', repo: 'OpenDriveLab/AMS', core: false },
  { id: 'chi0', repo: 'OpenDriveLab/kai0', core: false },
]

const HF_AGIBOT_DATASETS = [
  'agibot-world/AgiBotWorld-Beta',
  'agibot-world/AgiBotWorld-Alpha',
]

const SCHOLAR_PAPER_MATCHERS = [
  { id: 'wholebodyvla', match: 'wholebodyvla' },
  { id: 'univla', match: 'task-centric latent actions' },
  { id: 'agibot-world', match: 'agibot world colosseo' },
  { id: 'robodual', match: 'synergistic, generalized, and efficient dual-system' },
  { id: 'clover', match: 'closed-loop visuomotor control' },
  { id: 'mpi', match: 'learning manipulation by predicting interaction' },
  { id: 'ams', match: 'agility meets stability' },
  { id: 'chi0', match: 'taming distributional inconsistencies' },
  { id: 'elm', match: 'embodied understanding of driving scenarios' },
  { id: 'srformer', match: 'srformer' },
  { id: 'frequency-bias', match: 'frequency bias' },
  { id: 'agentcoder', match: 'agentcoder' },
]

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'qingwen-bu-homepage-metrics-updater',
      ...headers,
    },
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) {
    const safeUrl = url.replace(/api_key=[^&]+/gi, 'api_key=***')
    throw new Error(`HTTP ${res.status} for ${safeUrl}`)
  }
  return res.json()
}

async function updateGitHubStars(metrics) {
  const token = process.env.GITHUB_TOKEN
  const headers = token ? { Authorization: `Bearer ${token}` } : {}
  let updatedCount = 0

  for (const entry of GITHUB_REPOS) {
    try {
      const data = await fetchJson(`https://api.github.com/repos/${entry.repo}`, headers)
      if (typeof data.stargazers_count === 'number') {
        const prev = metrics.papers[entry.id]?.stars ?? 0
        metrics.papers[entry.id] = {
          ...metrics.papers[entry.id],
          stars: Math.max(prev, data.stargazers_count),
        }
        updatedCount++
      }
    } catch (err) {
      console.warn(`[GitHub] Skipped ${entry.repo}: ${err.message}`)
    }
  }

  const coreStarSum = GITHUB_REPOS.filter((r) => r.core).reduce(
    (sum, r) => sum + (metrics.papers[r.id]?.stars ?? 0),
    0
  )
  if (coreStarSum > 0) {
    metrics.totals.stars = Math.max(metrics.totals.stars ?? 0, coreStarSum)
  }
  console.log(`[GitHub] Updated ${updatedCount}/${GITHUB_REPOS.length} repos · Core stars: ${metrics.totals.stars}`)
}

async function updateHuggingFaceDownloads(metrics) {
  let agibotDownloads = 0
  let qwbuTotalDownloads = 0
  let univlaDownloads = 0

  try {
    const datasets = await fetchJson(
      'https://huggingface.co/api/datasets?author=agibot-world&expand[]=downloadsAllTime&expand[]=downloads'
    )
    if (Array.isArray(datasets)) {
      for (const ds of datasets) {
        if (HF_AGIBOT_DATASETS.includes(ds.id)) {
          agibotDownloads += Number(ds.downloadsAllTime ?? ds.downloads ?? 0)
        }
      }
    }
  } catch (err) {
    console.warn(`[HuggingFace] Failed to fetch agibot-world datasets: ${err.message}`)
  }

  try {
    const models = await fetchJson(
      'https://huggingface.co/api/models?author=qwbu&expand[]=downloadsAllTime&expand[]=downloads'
    )
    if (Array.isArray(models)) {
      for (const m of models) {
        const count = Number(m.downloadsAllTime ?? m.downloads ?? 0)
        qwbuTotalDownloads += count
        if (typeof m.id === 'string' && m.id.toLowerCase().includes('univla')) {
          univlaDownloads += count
        }
      }
    }
  } catch (err) {
    console.warn(`[HuggingFace] Failed to fetch qwbu models: ${err.message}`)
  }

  if (agibotDownloads > 0) {
    const prevAgi = metrics.papers['agibot-world']?.downloads ?? 0
    metrics.papers['agibot-world'] = {
      ...metrics.papers['agibot-world'],
      downloads: Math.max(prevAgi, agibotDownloads),
    }
  }

  if (univlaDownloads > 0) {
    const prevUni = metrics.papers['univla']?.downloads ?? 0
    metrics.papers['univla'] = {
      ...metrics.papers['univla'],
      downloads: Math.max(prevUni, univlaDownloads),
    }
  }

  const combined =
    (metrics.papers['agibot-world']?.downloads ?? 0) +
    (qwbuTotalDownloads > 0 ? qwbuTotalDownloads : metrics.papers['univla']?.downloads ?? 0)

  if (combined > 0) {
    metrics.totals.hfDownloads = Math.max(metrics.totals.hfDownloads ?? 0, combined)
  }
  console.log(
    `[HuggingFace] AgiBot World: ${metrics.papers['agibot-world']?.downloads} · UniVLA: ${metrics.papers['univla']?.downloads} · Total: ${metrics.totals.hfDownloads}`
  )
}

async function updateGoogleScholarViaSerpApi(metrics) {
  const apiKey = process.env.SERPAPI_API_KEY
  if (!apiKey) {
    console.log('[Scholar] SERPAPI_API_KEY not set — preserving cached citation counts.')
    return
  }

  try {
    const url = new URL('https://serpapi.com/search.json')
    url.searchParams.set('engine', 'google_scholar_author')
    url.searchParams.set('author_id', SCHOLAR_AUTHOR_ID)
    url.searchParams.set('num', '100')
    url.searchParams.set('api_key', apiKey)

    const data = await fetchJson(url.toString())

    const totalCitations = Number(data?.cited_by?.table?.[0]?.citations?.all ?? 0)
    if (totalCitations > 0) {
      metrics.totals.citations = Math.max(metrics.totals.citations ?? 0, totalCitations)
    }

    const articles = Array.isArray(data?.articles) ? data.articles : []
    let matched = 0
    for (const article of articles) {
      const titleLower = String(article?.title ?? '').toLowerCase()
      const cit = Number(article?.cited_by?.value ?? 0)
      if (!titleLower || cit <= 0) continue

      for (const matcher of SCHOLAR_PAPER_MATCHERS) {
        if (titleLower.includes(matcher.match)) {
          const prev = metrics.papers[matcher.id]?.citations ?? 0
          metrics.papers[matcher.id] = {
            ...metrics.papers[matcher.id],
            citations: Math.max(prev, cit),
          }
          matched++
          break
        }
      }
    }

    console.log(
      `[Scholar/SerpAPI] Total citations: ${metrics.totals.citations} · Matched ${matched} papers`
    )
  } catch (err) {
    console.warn(`[Scholar/SerpAPI] Failed to fetch citations (preserving cache): ${err.message}`)
  }
}

async function main() {
  const raw = await fs.readFile(METRICS_PATH, 'utf8')
  const metrics = JSON.parse(raw)

  await Promise.all([
    updateGitHubStars(metrics),
    updateHuggingFaceDownloads(metrics),
    updateGoogleScholarViaSerpApi(metrics),
  ])

  metrics.updatedAt = new Date().toISOString().slice(0, 10)
  await fs.writeFile(METRICS_PATH, JSON.stringify(metrics, null, 2) + '\n', 'utf8')
  console.log(`[Done] Saved updated metrics to ${METRICS_PATH} (${metrics.updatedAt})`)
}

main().catch((err) => {
  console.error('[update-metrics] Fatal error:', err)
  process.exit(1)
})
