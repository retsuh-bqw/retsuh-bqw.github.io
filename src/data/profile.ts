import metricsData from './metrics.json'

export type PillarId = 'data' | 'model' | 'control' | 'earlier'
export type GraphPillarId = 'origin' | 'data' | 'model' | 'control' | 'vision'

type PaperMetricsMap = Record<
  string,
  { citations?: number; stars?: number; downloads?: number }
>

const PAPER_METRICS: PaperMetricsMap = metricsData.papers

function formatTotalInt(n: number): string {
  const floored = n >= 100 ? Math.floor(n / 10) * 10 : n
  return `${floored.toLocaleString('en-US')}+`
}

function formatCompact(n: number, suffix = ''): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M+${suffix}`
  if (n >= 10_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K+${suffix}`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K${suffix}`
  return `${n}${suffix}`
}

function paperMetrics(
  id: string,
  extra?: { highlight?: string }
): { citations?: string; stars?: string; downloads?: string; highlight?: string } {
  const m = PAPER_METRICS[id]
  return {
    citations: m?.citations ? `${m.citations}+` : undefined,
    stars: m?.stars ? formatCompact(m.stars) : undefined,
    downloads: m?.downloads ? formatCompact(m.downloads, ' HF') : undefined,
    ...extra,
  }
}

export const METRICS_UPDATED_AT = metricsData.updatedAt

export interface Publication {
  id: string
  shortName: string
  title: string
  authors: string[]
  venue: string
  year: number
  role: string
  pillar: PillarId
  flagship: boolean
  highlightBadge?: string
  tldr: string
  impactNote?: string
  teaserImage?: string
  metrics?: {
    citations?: string
    stars?: string
    downloads?: string
    highlight?: string
  }
  links: {
    paper?: string
    code?: string
    project?: string
    huggingface?: string
    video?: string
  }
  bibtex: string
}

export interface TalkItem {
  id: string
  title: string
  nativeTitle?: string
  venue: string
  date: string
  platform: 'YouTube' | 'Bilibili' | 'BAAI Live' | 'Underline'
  duration?: string
  summary: string
  videoUrl: string
  eventUrl?: string
  publicationId?: string
}

export interface GraphNode {
  id: string
  label: string
  sublabel: string
  year: string
  pillar: GraphPillarId
  x: number // SVG coordinates in 960 x 400 viewBox
  y: number
  publicationId?: string
  role: string
  thesis: string
  takeaway: string
  metrics?: string
  links?: { label: string; url: string }[]
  isMilestone?: boolean
}

export interface GraphEdge {
  from: string
  to: string
  label?: string
  kind?: 'primary' | 'cross' | 'future'
}

export interface ExperienceItem {
  id: string
  period: string
  role: string
  org: string
  logo: string
  logoDark?: string
  location: string
  advisor?: string
  category: 'work' | 'education'
  highlights: string[]
  tags?: string[]
  links?: { label: string; url: string }[]
}

export const PROFILE = {
  name: 'Qingwen Bu',
  nativeName: '布清文',
  headline: 'Teaching Robots to Act from Human Data',
  subtitle:
    'Ph.D. Student in Computer Science at HKU · Research Scientist at Archon Robotics',
  bio: [
    'I am a Ph.D. student at the School of Computing and Data Science, The University of Hong Kong (HKU), advised by Prof. Hongyang Li and Prof. Yi Ma. I also serve as a Research Scientist on Pre-training & Data Infrastructure at Archon Robotics, and previously worked as Research Intern at ByteDance Seed and Shanghai AI Lab.',
    'My research asks a single foundational question: how can we transform web-scale human videos and cross-embodiment data into generalizable, real-world robotic intelligence? Along the three axes of Data, Model, and Control, my work spans from tabletop manipulation to whole-body humanoid loco-manipulation.',
  ],
  avatar: './images/avatar.jpg?v=2',
  email: 'qingwen.bu@connect.hku.hk',
  location: 'Hong Kong / Shanghai',
  links: {
    scholar: 'https://scholar.google.com/citations?user=-JCRysgAAAAJ',
    github: 'https://github.com/retsuh-bqw',
    huggingface: 'https://huggingface.co/qwbu',
    opendrivelab: 'https://opendrivelab.com',
    cv: '', // Drop your CV PDF into public/cv.pdf and set './cv.pdf'
  },
  telemetry: [
    {
      value: formatTotalInt(metricsData.totals.citations),
      label: 'Scholar Citations',
      detail: '85%+ from first / co-first authored works',
    },
    {
      value: formatCompact(metricsData.totals.stars, '+').replace('++', '+'),
      label: 'GitHub Stars',
      detail: 'Across lead & core open-source projects',
    },
    {
      value: formatCompact(metricsData.totals.hfDownloads),
      label: 'HF Downloads',
      detail: 'AgiBot World dataset & VLA checkpoints',
    },
  ],
}

export const PILLAR_META: Record<
  GraphPillarId,
  {
    name: string
    short: string
    question: string
    conclusion: string
    colorVar: string
    badgeClass: string
  }
> = {
  origin: {
    name: 'Perception Origins',
    short: 'Origins',
    question: 'Robust representations & visual grounding',
    conclusion: 'Foundation in robust CV, transformers & multi-agent reasoning.',
    colorVar: 'var(--pillar-origin)',
    badgeClass:
      'border-slate-300/80 text-slate-600 bg-slate-100/70 dark:border-slate-700 dark:text-slate-300 dark:bg-slate-800/60',
  },
  data: {
    name: 'Data · Where to Learn',
    short: 'Data',
    question: 'Teleoperation is costly — how do we scale with human & cross-embodiment data?',
    conclusion:
      'Egocentric human video scales cleanly and exhibits predictable co-training scaling laws with robot data.',
    colorVar: 'var(--pillar-data)',
    badgeClass:
      'border-sky-300/80 text-sky-700 bg-sky-50/90 dark:border-sky-800/80 dark:text-sky-300 dark:bg-sky-950/50',
  },
  model: {
    name: 'Model · What to Learn',
    short: 'Model',
    question: 'Action spaces differ across robots and web videos have no action labels.',
    conclusion:
      'Task-centric latent actions form an embodiment-agnostic action language across human video and robots.',
    colorVar: 'var(--pillar-model)',
    badgeClass:
      'border-blue-300/80 text-blue-700 bg-blue-50/90 dark:border-blue-800/80 dark:text-blue-300 dark:bg-blue-950/50',
  },
  control: {
    name: 'Control · How to Deploy',
    short: 'Control',
    question: 'Open-loop VLAs drift over long horizons and run too slowly for real hardware.',
    conclusion:
      'Closed-loop visual feedback, fast-slow dual systems, and humanoid RL turn VLA reasoning into reliable control.',
    colorVar: 'var(--pillar-control)',
    badgeClass:
      'border-teal-300/80 text-teal-700 bg-teal-50/90 dark:border-teal-800/80 dark:text-teal-300 dark:bg-teal-950/50',
  },
  vision: {
    name: 'Next Horizon',
    short: 'Vision',
    question: 'Whole-body intelligence with human-centric data as the scaling engine.',
    conclusion:
      'Scaling human-robot co-training from tabletop arms to full-body humanoid loco-manipulation.',
    colorVar: 'var(--pillar-vision)',
    badgeClass:
      'border-indigo-300/80 text-indigo-700 bg-indigo-50/90 dark:border-indigo-800/80 dark:text-indigo-300 dark:bg-indigo-950/50',
  },
}

export const GRAPH_NODES: GraphNode[] = [
  // Origins (2023)
  {
    id: 'perception',
    label: 'FreqBias · SRFormer',
    sublabel: "ICCV '23 · AAAI '24",
    year: '2023',
    pillar: 'origin',
    x: 96,
    y: 202,
    publicationId: 'srformer',
    role: 'First Author',
    thesis:
      'Early work on robust visual representations, frequency-domain feature control, and segmentation-empowered DETR detection.',
    takeaway:
      'Built strong foundations in vision backbones and robustness before pivoting from passive perception to embodied action.',
    metrics: '65+ citations · 90+ stars',
    links: [{ label: 'SRFormer Code', url: 'https://github.com/retsuh-bqw/SRFormer-Text-Det' }],
  },

  // Pillar A: Data (top lane, y=82)
  {
    id: 'mpi',
    label: 'MPI',
    sublabel: "RSS '24",
    year: '2024',
    pillar: 'data',
    x: 298,
    y: 82,
    publicationId: 'mpi',
    role: 'Co-First Author',
    thesis:
      'Can robots learn manipulation representations purely from human interaction videos without robot trajectories?',
    takeaway:
      'Predicting future interaction states and object affordances from human videos alone yields transferable visuomotor representations.',
    metrics: '66+ citations · 118+ stars',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2406.00439' },
      { label: 'Code', url: 'https://github.com/OpenDriveLab/MPI' },
    ],
  },
  {
    id: 'agibot',
    label: 'AgiBot World',
    sublabel: "IROS '25 Finalist",
    year: '2025',
    pillar: 'data',
    x: 526,
    y: 82,
    publicationId: 'agibot-world',
    role: 'Lead Core Contributor',
    thesis:
      'First million-trajectory real-robot manipulation platform (100+ robots, 217 tasks) + GO-1 ViLLA foundation policy.',
    takeaway:
      'Demonstrated +30% average gain over Open X-Embodiment pretraining and predictable scaling with diverse real-world data.',
    metrics: '396+ citations · 3.2K stars · 1.37M HF downloads',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2503.06669' },
      { label: 'GitHub', url: 'https://github.com/OpenDriveLab/AgiBot-World' },
    ],
  },
  {
    id: 'egonomy',
    label: 'Co-Training Laws',
    sublabel: 'ByteDance Seed · 2026',
    year: '2026',
    pillar: 'data',
    x: 754,
    y: 82,
    role: 'Research Intern (Lead)',
    thesis:
      'Empirical study of scaling and transferability laws in large-scale human-robot co-training (100K+ hrs egocentric pipelines).',
    takeaway:
      'Characterized predictable power-law gains with human data diversity and four axes of transfer (spatial, semantic, object, scene) to real robots.',
    metrics: '100K+ hrs egocentric pipeline · Research Milestone',
    isMilestone: true,
  },

  // Pillar B: Model (middle lane, y=202)
  {
    id: 'elm',
    label: 'ELM',
    sublabel: "ECCV '24",
    year: '2024',
    pillar: 'model',
    x: 298,
    y: 202,
    publicationId: 'elm',
    role: 'Co-First Author',
    thesis:
      'Equipping Vision-Language Models with spatial localization and long-horizon temporal understanding for embodied driving scenes.',
    takeaway:
      'Bridged general-purpose VLMs with physically grounded space-time reasoning — a direct stepping stone to VLA architectures.',
    metrics: '102+ citations · 209+ stars',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2403.04593' },
      { label: 'Code', url: 'https://github.com/OpenDriveLab/ELM' },
    ],
  },
  {
    id: 'univla',
    label: 'UniVLA',
    sublabel: "RSS '25",
    year: '2025',
    pillar: 'model',
    x: 526,
    y: 202,
    publicationId: 'univla',
    role: 'First Author',
    thesis:
      'Learning task-centric latent actions directly from unlabeled videos to unify human demos, cross-embodiment robots, and navigation.',
    takeaway:
      'Matches or beats OpenVLA using ~1/20× pretraining compute (95.2% LIBERO, 81.7% real-robot); #5 most-cited paper at RSS 2025.',
    metrics: '411+ citations · 1.1K stars · 10K+ HF downloads',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2505.06111' },
      { label: 'GitHub', url: 'https://github.com/OpenDriveLab/UniVLA' },
    ],
  },
  {
    id: 'wholebodyvla',
    label: 'WholeBodyVLA',
    sublabel: "ICLR '26",
    year: '2026',
    pillar: 'model',
    x: 754,
    y: 202,
    publicationId: 'wholebodyvla',
    role: 'Project Co-Lead',
    thesis:
      'Unified latent VLA trained on low-cost egocentric videos + loco-manipulation-oriented RL for large-space humanoid control.',
    takeaway:
      'Extends latent actions from tabletop arms to full-body humanoid loco-manipulation on AgiBot X2, outperforming prior baselines by +21.3%.',
    metrics: '52+ citations · 576+ stars',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2512.11047' },
      { label: 'GitHub', url: 'https://github.com/OpenDriveLab/WholebodyVLA' },
    ],
  },

  // Pillar C: Control (bottom lane, y=322)
  {
    id: 'clover',
    label: 'CLOVER',
    sublabel: "NeurIPS '24",
    year: '2024',
    pillar: 'control',
    x: 298,
    y: 322,
    publicationId: 'clover',
    role: 'Co-First Author (Lead)',
    thesis:
      'Inspired by classical feedback control: pairs text-conditioned generative visual sub-goals with an explicit closed-loop error controller.',
    takeaway:
      'Eliminates compounding drift in long-horizon visuomotor manipulation and recovers robustly under visual perturbations.',
    metrics: '80+ citations · 136+ stars',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2409.09016' },
      { label: 'GitHub', url: 'https://github.com/OpenDriveLab/CLOVER' },
    ],
  },
  {
    id: 'robodual',
    label: 'RoboDual',
    sublabel: "arXiv '24",
    year: '2024',
    pillar: 'control',
    x: 526,
    y: 322,
    publicationId: 'robodual',
    role: 'First Author',
    thesis:
      'Synergistic dual-system architecture pairing a slow generalist VLA (semantic reasoning) with a fast diffusion specialist (reactive control).',
    takeaway:
      'Unlocks high-frequency, practical real-world deployment while preserving generalist generalization and cutting specialist data needs.',
    metrics: '85+ citations · 109+ stars',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2410.08001' },
      { label: 'Project', url: 'https://opendrivelab.com/RoboDual/' },
    ],
  },
  {
    id: 'ams-chi0',
    label: 'AMS · χ0',
    sublabel: "ICRA '26 · arXiv '26",
    year: '2026',
    pillar: 'control',
    x: 754,
    y: 322,
    publicationId: 'ams',
    role: 'Co-Author',
    thesis:
      'Production-grade physical execution: agile & stable humanoid whole-body control (AMS) and robust long-horizon garment manipulation (χ0).',
    takeaway:
      'Closes the deployment loop with heterogeneous humanoid motion tracking and train-deploy distributional alignment.',
    metrics: '45+ citations · 654+ combined stars',
    links: [
      { label: 'AMS', url: 'https://github.com/OpenDriveLab/AMS' },
      { label: 'χ0 (kai0)', url: 'https://github.com/OpenDriveLab/kai0' },
    ],
  },

  // Converging Future Vision (far right, x=964, y=202)
  {
    id: 'vision',
    label: 'Whole-Body Intelligence',
    sublabel: '2026 → Future',
    year: 'Next',
    pillar: 'vision',
    x: 964,
    y: 202,
    role: 'Ongoing Vision',
    thesis:
      'Pairing human-data-scaled, omni-modal instruction-following System 1 policies with frontier agentic System 2 reasoning for generalizable whole-body robotics.',
    takeaway:
      'Converging scalable egocentric data infrastructure, omni-modal physical execution (S1), and long-horizon agentic orchestration (S2).',
    metrics: 'HKU Ph.D. & Archon Robotics',
    links: [
      {
        label: 'Archon Blog',
        url: 'https://www.archon.tech/research/experience-engineered',
      },
    ],
    isMilestone: true,
  },
]

export const GRAPH_EDGES: GraphEdge[] = [
  // Origins fan-out
  { from: 'perception', to: 'mpi', kind: 'primary' },
  { from: 'perception', to: 'elm', kind: 'primary' },
  { from: 'perception', to: 'clover', kind: 'primary' },

  // Data track
  { from: 'mpi', to: 'agibot', kind: 'primary' },
  { from: 'agibot', to: 'egonomy', kind: 'primary' },

  // Model track
  { from: 'elm', to: 'univla', kind: 'primary' },
  { from: 'univla', to: 'wholebodyvla', kind: 'primary' },

  // Control track
  { from: 'clover', to: 'robodual', kind: 'primary' },
  { from: 'robodual', to: 'ams-chi0', kind: 'primary' },

  // Cross-pillar synthesis (the key intellectual bridges!)
  { from: 'mpi', to: 'univla', kind: 'cross' },
  { from: 'agibot', to: 'univla', kind: 'cross' },
  { from: 'agibot', to: 'wholebodyvla', kind: 'cross' },
  { from: 'robodual', to: 'wholebodyvla', kind: 'cross' },
  { from: 'ams-chi0', to: 'wholebodyvla', kind: 'cross' },

  // Convergence into Whole-Body Intelligence
  { from: 'egonomy', to: 'vision', kind: 'future' },
  { from: 'wholebodyvla', to: 'vision', kind: 'future' },
  { from: 'ams-chi0', to: 'vision', kind: 'future' },
]

export const PUBLICATIONS: Publication[] = [
  {
    id: 'wholebodyvla',
    shortName: 'WholeBodyVLA',
    title: 'WholeBodyVLA: Towards Unified Latent VLA for Whole-Body Loco-Manipulation Control',
    authors: [
      'Haoran Jiang*',
      'Jin Chen*',
      'Qingwen Bu',
      'Li Chen',
      'Modi Shi',
      'Yanjie Zhang',
      'Delong Li',
      'Chuanzhe Suo',
      'Chuang Wang',
      'Zhihui Peng',
      'Hongyang Li',
    ],
    venue: 'ICLR 2026',
    year: 2026,
    role: 'Project Co-Lead',
    pillar: 'model',
    flagship: true,
    highlightBadge: 'ICLR 2026',
    tldr: 'Introduces a unified latent learning framework enabling humanoid robots to perform large-space loco-manipulation by combining a VLA pretrained on low-cost egocentric videos with a loco-manipulation-oriented RL controller.',
    impactNote:
      '+21.3% success rate over prior baselines on AgiBot X2 across squatting pick-up, mobile bimanual palletizing, and 50 kg cart pushing.',
    teaserImage: './images/teaser-wholebodyvla.jpg?v=3',
    metrics: paperMetrics('wholebodyvla', { highlight: '+21.3% on AgiBot X2' }),
    links: {
      paper: 'https://arxiv.org/abs/2512.11047',
      code: 'https://github.com/OpenDriveLab/WholebodyVLA',
    },
    bibtex: `@inproceedings{jiang2026wholebodyvla,
  title     = {WholeBodyVLA: Towards Unified Latent VLA for Whole-Body Loco-Manipulation Control},
  author    = {Jiang, Haoran and Chen, Jin and Bu, Qingwen and Chen, Li and Shi, Modi and Zhang, Yanjie and Li, Delong and Suo, Chuanzhe and Wang, Chuang and Peng, Zhihui and Li, Hongyang},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2026}
}`,
  },
  {
    id: 'univla',
    shortName: 'UniVLA',
    title: 'UniVLA: Learning to Act Anywhere with Task-centric Latent Actions',
    authors: [
      'Qingwen Bu',
      'Yanting Yang',
      'Jisong Cai',
      'Shenyuan Gao',
      'Guanghui Ren',
      'Maoqing Yao',
      'Ping Luo',
      'Hongyang Li',
    ],
    venue: 'RSS 2025',
    year: 2025,
    role: 'First Author',
    pillar: 'model',
    flagship: true,
    highlightBadge: 'RSS 2025 · #5 Most Cited · IROS’25 Official Baseline',
    tldr: 'Extracts unsupervised task-centric, embodiment-agnostic latent actions directly from web-scale videos, enabling generalist robotic policies to pretrain across human video, manipulation, and navigation data.',
    impactNote:
      'Achieves 95.2% on LIBERO and 81.7% on real-robot benchmarks with ~1/20× the pretraining compute of OpenVLA.',
    teaserImage: './images/teaser-univla.jpg?v=2',
    metrics: paperMetrics('univla'),
    links: {
      paper: 'https://arxiv.org/abs/2505.06111',
      code: 'https://github.com/OpenDriveLab/UniVLA',
      huggingface: 'https://huggingface.co/qwbu',
      video: 'https://www.youtube.com/watch?v=QqK0IKINJEQ&t=8981s',
    },
    bibtex: `@inproceedings{bu2025univla,
  title     = {UniVLA: Learning to Act Anywhere with Task-centric Latent Actions},
  author    = {Bu, Qingwen and Yang, Yanting and Cai, Jisong and Gao, Shenyuan and Ren, Guanghui and Yao, Maoqing and Luo, Ping and Li, Hongyang},
  booktitle = {Robotics: Science and Systems (RSS)},
  year      = {2025}
}`,
  },
  {
    id: 'agibot-world',
    shortName: 'AgiBot World',
    title:
      'AgiBot World Colosseo: A Large-Scale Manipulation Platform for Scalable and Intelligent Embodied Systems',
    authors: [
      'Qingwen Bu',
      'Guanghui Ren',
      'Chiming Liu',
      'Chengen Xie',
      'Modi Shi',
      'Xindong He',
      'Jianheng Song',
      'Yuxiang Lu',
      'Siyuan Feng',
      'et al.',
    ],
    venue: 'IROS 2025',
    year: 2025,
    role: 'Lead Core Contributor (First Author)',
    pillar: 'data',
    flagship: true,
    highlightBadge: 'IROS 2025 Best Paper on Cognitive Robotics Finalist',
    tldr: 'The first million-trajectory open-source real-robot manipulation platform spanning 100+ robots and 217 diverse real-world tasks, paired with the GO-1 ViLLA generalist policy incorporating latent action planning.',
    impactNote:
      'Pretraining on AgiBot World improves downstream policy success by +30% over Open X-Embodiment; 1.37M+ dataset downloads on Hugging Face.',
    teaserImage: './images/teaser-agibot.jpg?v=2',
    metrics: paperMetrics('agibot-world'),
    links: {
      paper: 'https://arxiv.org/abs/2503.06669',
      code: 'https://github.com/OpenDriveLab/AgiBot-World',
      project: 'https://agibot-world.com',
    },
    bibtex: `@inproceedings{bu2025agibot,
  title     = {AgiBot World Colosseo: A Large-Scale Manipulation Platform for Scalable and Intelligent Embodied Systems},
  author    = {Bu, Qingwen and Cai, Jisong and Chen, Li and Cui, Xiuqing and Ding, Yan and Feng, Siyuan and Gao, Shenyuan and He, Xindong and Huang, Xu and Jiang, Shu and others},
  booktitle = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year      = {2025}
}`,
  },
  {
    id: 'robodual',
    shortName: 'RoboDual',
    title: 'Towards Synergistic, Generalized, and Efficient Dual-System for Robotic Manipulation',
    authors: [
      'Qingwen Bu',
      'Hongyang Li†',
      'Li Chen',
      'Jisong Cai',
      'Jia Zeng',
      'Heming Cui',
      'Maoqing Yao',
      'Yu Qiao',
    ],
    venue: 'arXiv 2024',
    year: 2024,
    role: 'First Author',
    pillar: 'control',
    flagship: true,
    highlightBadge: 'Dual-System VLA',
    tldr: 'Proposes a synergistic fast-slow dual-system architecture coupling a generalist VLA for semantic reasoning with a lightweight diffusion specialist for high-frequency multi-step action generation.',
    impactNote:
      'Dramatically improves inference speed and real-robot deployment efficiency while retaining strong out-of-distribution generalization.',
    teaserImage: './images/teaser-robodual.jpg?v=2',
    metrics: paperMetrics('robodual'),
    links: {
      paper: 'https://arxiv.org/abs/2410.08001',
      code: 'https://github.com/OpenDriveLab/RoboDual',
      project: 'https://opendrivelab.com/RoboDual/',
    },
    bibtex: `@article{bu2024robodual,
  title   = {Towards Synergistic, Generalized, and Efficient Dual-System for Robotic Manipulation},
  author  = {Bu, Qingwen and Li, Hongyang and Chen, Li and Cai, Jisong and Zeng, Jia and Cui, Heming and Yao, Maoqing and Qiao, Yu},
  journal = {arXiv preprint arXiv:2410.08001},
  year    = {2024}
}`,
  },
  {
    id: 'clover',
    shortName: 'CLOVER',
    title: 'Closed-Loop Visuomotor Control with Generative Expectation for Robotic Manipulation',
    authors: [
      'Qingwen Bu*',
      'Jia Zeng*',
      'Li Chen*',
      'Yanchao Yang',
      'Guyue Zhou',
      'Junchi Yan',
      'Ping Luo',
      'Heming Cui',
      'Yi Ma',
      'Hongyang Li†',
    ],
    venue: 'NeurIPS 2024',
    year: 2024,
    role: 'Co-First Author (Lead)',
    pillar: 'control',
    flagship: true,
    highlightBadge: 'NeurIPS 2024',
    tldr: 'Inspired by classical automatic control systems, CLOVER pairs a text-conditioned video diffusion planner with a measurable embedding space and feedback-driven controller for adaptive long-horizon manipulation.',
    impactNote:
      'Mitigates open-loop error accumulation and achieves robust closed-loop error recovery under visual distractions.',
    teaserImage: './images/teaser-clover.jpg?v=2',
    metrics: paperMetrics('clover'),
    links: {
      paper: 'https://arxiv.org/abs/2409.09016',
      code: 'https://github.com/OpenDriveLab/CLOVER',
      video: 'https://www.bilibili.com/video/BV1rHqZYeECL',
    },
    bibtex: `@inproceedings{bu2024clover,
  title     = {Closed-Loop Visuomotor Control with Generative Expectation for Robotic Manipulation},
  author    = {Bu, Qingwen and Zeng, Jia and Chen, Li and Yang, Yanchao and Zhou, Guyue and Yan, Junchi and Luo, Ping and Cui, Heming and Ma, Yi and Li, Hongyang},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2024}
}`,
  },
  {
    id: 'mpi',
    shortName: 'MPI',
    title: 'Learning Manipulation by Predicting Interaction',
    authors: [
      'Jia Zeng*',
      'Qingwen Bu*',
      'Bangjun Wang*',
      'Wenke Xia*',
      'Li Chen',
      'Hao Dong',
      'Haoming Song',
      'Dong Wang',
      'Di Hu',
      'Ping Luo',
      'Heming Cui',
      'Bin Zhao†',
      'Xuelong Li',
      'Yu Qiao',
      'Hongyang Li†',
    ],
    venue: 'RSS 2024',
    year: 2024,
    role: 'Co-First Author',
    pillar: 'data',
    flagship: true,
    highlightBadge: 'RSS 2024',
    tldr: 'A general representation pretraining pipeline that learns how-to-interact and where-to-interact purely from unlabeled human videos by predicting interaction transitions and manipulated objects.',
    teaserImage: './images/teaser-mpi.jpg?v=2',
    metrics: paperMetrics('mpi'),
    links: {
      paper: 'https://arxiv.org/abs/2406.00439',
      code: 'https://github.com/OpenDriveLab/MPI',
    },
    bibtex: `@inproceedings{zeng2024mpi,
  title     = {Learning Manipulation by Predicting Interaction},
  author    = {Zeng, Jia and Bu, Qingwen and Wang, Bangjun and Xia, Wenke and Chen, Li and Dong, Hao and Song, Haoming and Wang, Dong and Hu, Di and Luo, Ping and Cui, Heming and Zhao, Bin and Li, Xuelong and Qiao, Yu and Li, Hongyang},
  booktitle = {Robotics: Science and Systems (RSS)},
  year      = {2024}
}`,
  },

  // Supporting Embodied AI Works
  {
    id: 'ams',
    shortName: 'AMS',
    title: 'Agility Meets Stability: Versatile Humanoid Control with Heterogeneous Data',
    authors: ['Cunyuan Zheng', 'Qingwen Bu', 'Hao Zhao', 'Ping Luo', 'Hongyang Li'],
    venue: 'ICRA 2026',
    year: 2026,
    role: 'Co-Author',
    pillar: 'control',
    flagship: false,
    tldr: 'Unifies dynamic human motion tracking and physically constrained extreme balance into a single versatile humanoid whole-body controller trained on heterogeneous data.',
    metrics: paperMetrics('ams'),
    links: {
      paper: 'https://arxiv.org/abs/2511.17373',
      code: 'https://github.com/OpenDriveLab/AMS',
    },
    bibtex: `@inproceedings{zheng2026ams,
  title     = {Agility Meets Stability: Versatile Humanoid Control with Heterogeneous Data},
  author    = {Zheng, Cunyuan and Bu, Qingwen and Zhao, Hao and Luo, Ping and Li, Hongyang},
  booktitle = {IEEE International Conference on Robotics and Automation (ICRA)},
  year      = {2026}
}`,
  },
  {
    id: 'chi0',
    shortName: 'χ0',
    title: 'χ0: Resource-Aware Robust Manipulation via Taming Distributional Inconsistencies',
    authors: ['OpenDriveLab Team (Co-Author: Qingwen Bu)'],
    venue: 'arXiv 2026',
    year: 2026,
    role: 'Co-Author',
    pillar: 'control',
    flagship: false,
    tldr: 'Achieves production-level robustness in long-horizon bimanual garment manipulation through model arithmetic, stage-aware advantage estimation, and train-deploy alignment.',
    metrics: paperMetrics('chi0'),
    links: {
      paper: 'https://huggingface.co/papers/2602.09021',
      code: 'https://github.com/OpenDriveLab/kai0',
    },
    bibtex: `@article{opendrivelab2026chi0,
  title   = {chi0: Resource-Aware Robust Manipulation via Taming Distributional Inconsistencies},
  author  = {OpenDriveLab Team and Bu, Qingwen},
  journal = {arXiv preprint arXiv:2602.09021},
  year    = {2026}
}`,
  },

  // Earlier / Cross-Domain Works
  {
    id: 'elm',
    shortName: 'ELM',
    title: 'Embodied Understanding of Driving Scenarios',
    authors: [
      'Yunsong Zhou*',
      'Linyan Huang*',
      'Qingwen Bu*',
      'Jia Zeng',
      'Tianyu Li',
      'Hang Qiu',
      'Hongzi Zhu',
      'Minyi Guo',
      'Yu Qiao',
      'Hongyang Li†',
    ],
    venue: 'ECCV 2024',
    year: 2024,
    role: 'Co-First Author',
    pillar: 'earlier',
    flagship: false,
    tldr: 'Applies Vision-Language Models to achieve spatially grounded, long-horizon embodied understanding of autonomous driving scenarios alongside a comprehensive multi-task benchmark.',
    metrics: paperMetrics('elm'),
    links: {
      paper: 'https://arxiv.org/abs/2403.04593',
      code: 'https://github.com/OpenDriveLab/ELM',
    },
    bibtex: `@inproceedings{zhou2024elm,
  title     = {Embodied Understanding of Driving Scenarios},
  author    = {Zhou, Yunsong and Huang, Linyan and Bu, Qingwen and Zeng, Jia and Li, Tianyu and Qiu, Hang and Zhu, Hongzi and Guo, Minyi and Qiao, Yu and Li, Hongyang},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2024}
}`,
  },
  {
    id: 'srformer',
    shortName: 'SRFormer',
    title: 'SRFormer: Empowering Regression-Based Text Detection Transformer with Segmentation',
    authors: ['Qingwen Bu', 'Sungrae Park†', 'Minsoo Khang', 'Yichuan Cheng'],
    venue: 'AAAI 2024',
    year: 2024,
    role: 'First Author',
    pillar: 'earlier',
    flagship: false,
    tldr: 'Synergistically incorporates segmentation into DETR-based scene text detection, demonstrating superior robustness, training efficiency, and state-of-the-art accuracy.',
    metrics: paperMetrics('srformer'),
    links: {
      code: 'https://github.com/retsuh-bqw/SRFormer-Text-Det',
      video:
        'https://underline.io/lecture/91752-srformer-text-detection-transformer-with-incorporated-segmentation-and-regression',
    },
    bibtex: `@inproceedings{bu2024srformer,
  title     = {SRFormer: Empowering Regression-Based Text Detection Transformer with Segmentation},
  author    = {Bu, Qingwen and Park, Sungrae and Khang, Minsoo and Cheng, Yichuan},
  booktitle = {AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2024}
}`,
  },
  {
    id: 'frequency-bias',
    shortName: 'Frequency Bias',
    title: 'Towards Building More Robust Models with Frequency Bias',
    authors: ['Qingwen Bu', 'Dong Huang', 'Heming Cui'],
    venue: 'ICCV 2023',
    year: 2023,
    role: 'First Author',
    pillar: 'earlier',
    flagship: false,
    tldr: 'Investigates frequency characteristics of adversarially trained models and introduces a plug-and-play module to adaptively reconfigure low- and high-frequency feature components.',
    metrics: paperMetrics('frequency-bias'),
    links: {
      paper: 'https://arxiv.org/abs/2307.09763',
      code: 'https://github.com/retsuh-bqw/ICCV23-Towards-Building-More-Robust-Models-with-Frequency-Bias',
    },
    bibtex: `@inproceedings{bu2023frequency,
  title     = {Towards Building More Robust Models with Frequency Bias},
  author    = {Bu, Qingwen and Huang, Dong and Cui, Heming},
  booktitle = {IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2023}
}`,
  },
  {
    id: 'agentcoder',
    shortName: 'AgentCoder',
    title: 'AgentCoder: Multi-Agent-Based Code Generation with Iterative Testing and Optimisation',
    authors: ['Dong Huang*', 'Qingwen Bu*', 'Jie M. Zhang', 'Michael Luck', 'Heming Cui'],
    venue: 'arXiv 2023',
    year: 2023,
    role: 'Co-First Author',
    pillar: 'earlier',
    flagship: false,
    tldr: 'Cross-domain collaboration introducing a multi-agent LLM framework dividing programming, test design, and execution feedback into specialized iterative agents.',
    metrics: paperMetrics('agentcoder'),
    links: {
      paper: 'https://arxiv.org/abs/2312.13010',
    },
    bibtex: `@article{huang2023agentcoder,
  title   = {AgentCoder: Multi-Agent-Based Code Generation with Iterative Testing and Optimisation},
  author  = {Huang, Dong and Bu, Qingwen and Zhang, Jie M. and Luck, Michael and Cui, Heming},
  journal = {arXiv preprint arXiv:2312.13010},
  year    = {2023}
}`,
  },
]

export const RESEARCH_VISION = {
  eyebrow: 'Research Vision · Ongoing Direction',
  title: 'From Human-Centric Scaling to Agentic Whole-Body Intelligence',
  thesis:
    'Frontier reasoning models are rapidly acquiring long-horizon planning, self-correction, and native robot-use capabilities — yet physical deployment remains bottlenecked by costly teleoperation and narrow low-level policies. My vision bridges both ends: scaling human-centric video data as the foundation for an omni-modal instruction-following System 1, paired with an agentic System 2 for generalizable, real-time whole-body robotics.',
  archonBlog: {
    label: 'Featured Technical Blog · Archon Robotics (Nov 2026)',
    title: 'Experience, Engineered: Whole-Body Human and Robot Experience You Can Steer, Search, and Trust',
    url: 'https://www.archon.tech/research/experience-engineered',
    summary:
      'Introduces the whole-body data platform behind Archon Robotics’ humanoid foundation models: moving beyond raw volume to complete whole-body capture, semantic tagging & retrieval, controllable scene/task distributions, and evaluation-driven closed-loop collection routed to the right learning method.',
    stats: [
      { value: '≥ 10K hrs/wk', label: 'Weekly Output' },
      { value: '> 20K', label: 'Task Coverage' },
      { value: '≥ 50', label: 'Scenes per Task' },
      { value: '> 90% · < 30m', label: 'Usable · QC Loop' },
    ],
  },
  egonomyHighlight: {
    label: 'Empirical Foundation · ByteDance Seed (2025–2026)',
    title: 'Scaling & Transferability Laws of Human-Robot Co-Training',
    summary:
      'Built large-scale egocentric human data pipelines (100K+ hrs) and empirically characterized human-robot co-training scaling laws across diverse action representations — observing predictable performance gains with human data diversity, multi-axis transfer (spatial, semantic, object, and scene generalization), and emergent rapid skill acquisition.',
  },
  agenticDualSystem: {
    label: 'Target Architecture · Agentic Dual-System',
    title: 'Omni-Modal System 1 × Agentic System 2',
    summary:
      'Extending the fast-slow synergy pioneered in RoboDual and CLOVER into the era of frontier reasoning agents: decoupling deliberate open-world agency from high-frequency, omni-modal physical execution.',
    system2: {
      tag: 'System 2 · Agent',
      title: 'Frontier Reasoning & Agentic Orchestration',
      cadence: 'Deliberative · Long-Horizon',
      points: [
        'Chain-of-thought task decomposition, open-world physical reasoning, and autonomous failure recovery',
        'Native robot-use planning & verification without brittle task-specific harnesses',
        'Synthesizes rich multimodal directives (language, goal frames, spatial cues) rather than raw motor torques',
      ],
    },
    system1: {
      tag: 'System 1 · Executor',
      title: 'Omni-Modal Instruction-Following Whole-Body Policy',
      cadence: 'Real-Time · High-Freq',
      points: [
        'Follows omni-modal prompts seamlessly — natural language, visual goals, human video demos, spatial keypoints, and latent actions',
        'Pretrained on web-scale human video + cross-embodiment corpora for broad zero-shot motor generalization',
        'Executes agile, contact-rich whole-body loco-manipulation via unified latent VLA + RL control',
      ],
    },
  },
  questions: [
    {
      index: '01',
      title: 'What Transfers from Humans to Humanoids?',
      description:
        'Decoupling high-level semantic intent, latent motion priors, and sparse keypoint whole-body tracking across morphological gaps.',
    },
    {
      index: '02',
      title: 'Omni-Modal Instruction-Following System 1',
      description:
        'Designing a unified motor interface that natively grounds text, visual sub-goals, human video prompts, and spatial trajectories into reactive whole-body action.',
    },
    {
      index: '03',
      title: 'Agentic System 2 × System 1 Synergy',
      description:
        'Connecting frontier reasoning agents with fast, generalizable S1 executors via structured omni-modal interfaces and closed-loop visual feedback.',
    },
    {
      index: '04',
      title: 'Scaling Laws & Data-Centric Feedback Loops',
      description:
        'Quantifying optimal human-to-robot co-training mixtures and closing the loop from real-world evaluation back to targeted data collection.',
    },
  ],
  motto: 'Turning every human action into a lesson for generalist, agentic robots.',
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'archon',
    period: 'Apr 2026 — Present',
    role: 'Research Scientist · Pre-training & Data Infra',
    org: 'Archon Robotics',
    logo: './images/archon-logo-light.png',
    logoDark: './images/archon-logo-dark.png',
    location: 'Shanghai / Remote',
    category: 'work',
    highlights: [
      'Leading pre-training architecture and scalable whole-body human & robot data infrastructure for generalist humanoid foundation models.',
    ],
    tags: ['Pre-training', 'Whole-Body Data Platform', 'Foundation Models'],
    links: [
      {
        label: 'Blog: Experience, Engineered',
        url: 'https://www.archon.tech/research/experience-engineered',
      },
    ],
  },
  {
    id: 'hku-phd',
    period: 'Oct 2025 — Present',
    role: 'Ph.D. Student · School of Computing and Data Science',
    org: 'The University of Hong Kong (HKU)',
    logo: './images/logos/hku.png?v=2',
    location: 'Hong Kong',
    advisor: 'Advised by Prof. Hongyang Li & Prof. Yi Ma',
    category: 'education',
    highlights: [
      'Researching whole-body humanoid intelligence, unified latent VLA pretraining, and human-centric scaling laws.',
    ],
    tags: ['Embodied AI', 'Whole-Body VLA'],
  },
  {
    id: 'bytedance-seed',
    period: 'Jun 2025 — Apr 2026',
    role: 'Human Data Scaling & Pre-training',
    org: 'ByteDance Seed',
    logo: './images/logos/bytedance-seed.svg',
    location: 'Shanghai',
    advisor: 'Supervisor: Prof. Zhihao Fan',
    category: 'work',
    highlights: [
      'Engineered 100K+ hour egocentric human data pipelines and co-developed pretrained Vision-Language-Action models.',
      'Empirically characterized scaling and transferability laws of large-scale human-robot co-training.',
    ],
    tags: ['100K+ hrs Egocentric Data', 'VLA Pre-training', 'Scaling Laws'],
  },
  {
    id: 'opendrivelab',
    period: 'Sep 2023 — Present',
    role: 'Research Intern · Robotic Manipulation',
    org: 'OpenDriveLab @ Shanghai AI Lab',
    logo: './images/logos/opendrivelab.png',
    location: 'Shanghai',
    advisor: 'Supervisor: Prof. Hongyang Li',
    category: 'work',
    highlights: [
      'Pioneered the group’s robot learning research agenda with multiple lead-authored works across RSS, NeurIPS, IROS, and ICLR.',
      'Focus on full-spectrum embodied data utilization, latent action modeling, and dual-system/closed-loop deployment.',
    ],
    tags: ['UniVLA', 'AgiBot World', 'WholeBodyVLA', 'CLOVER'],
  },
  {
    id: 'sjtu',
    period: 'Sep 2023 — Jun 2025',
    role: 'Ph.D. Student · Wu Wenjun AI Honorary Doctoral Class',
    org: 'Shanghai Jiao Tong University (SJTU)',
    logo: './images/logos/sjtu.png',
    location: 'Shanghai',
    category: 'education',
    highlights: [
      'Completed two years of doctoral research in embodied AI and robot learning before transitioning to HKU to continue with Prof. Hongyang Li & Prof. Yi Ma.',
    ],
  },
  {
    id: 'hkust',
    period: 'Jan 2023 — Aug 2023',
    role: 'Research Assistant · Scene Text Detection',
    org: 'The Hong Kong University of Science and Technology (HKUST)',
    logo: './images/logos/hkust.png',
    location: 'Hong Kong',
    advisor: 'Supervisor: Dr. Sungrae Park',
    category: 'work',
    highlights: [
      'Developed SRFormer (AAAI 2024), integrating segmentation into DETR-based scene text detection.',
    ],
  },
  {
    id: 'hku-ra',
    period: 'Apr 2022 — Sep 2022',
    role: 'Research Assistant · Adversarial Machine Learning',
    org: 'The University of Hong Kong (HKU)',
    logo: './images/logos/hku.png?v=2',
    location: 'Hong Kong',
    advisor: 'Supervisor: Prof. Heming Cui',
    category: 'work',
    highlights: [
      'Investigated frequency-domain robustness in adversarial training, published at ICCV 2023.',
    ],
  },
  {
    id: 'hust',
    period: 'Sep 2019 — Jun 2023',
    role: 'B.E. in Automation (AI Focused)',
    org: 'Huazhong University of Science and Technology (HUST)',
    logo: './images/logos/hust.png',
    location: 'Wuhan',
    category: 'education',
    highlights: [
      'School of Artificial Intelligence and Automation · GPA: 3.94 / 4.0 (91.1 / 100) · Rank: 3 / 79.',
      'Hands-on robotics engineering background through RoboMaster University Championship (National 1st & 2nd Prize).',
    ],
  },
]

export const TALKS: TalkItem[] = [
  {
    id: 'rss25-univla',
    title: 'UniVLA: Learning to Act Anywhere with Task-centric Latent Actions',
    venue: 'RSS 2025 · Session 2 (VLA Models), Los Angeles',
    date: 'Jun 2025',
    platform: 'YouTube',
    duration: 'Conference Talk · 2:29:41',
    summary:
      'Official Robotics: Science and Systems 2025 oral presentation introducing task-centric latent actions for cross-embodiment VLA pretraining.',
    videoUrl: 'https://www.youtube.com/watch?v=QqK0IKINJEQ&t=8981s',
    publicationId: 'univla',
  },
  {
    id: 'lumina-univla',
    title: 'UniVLA: Building a Unified & Scalable Action Space for Generalist Robots',
    nativeTitle: '【Lumina Talk 第3期】UniVLA: 构建通用可扩展的机器人动作空间',
    venue: 'Lumina Embodied AI Community (Lumina Talks Ep. 3)',
    date: 'Jun 2025',
    platform: 'Bilibili',
    duration: '54 min',
    summary:
      'In-depth invited talk & Q&A walking through latent action modeling, internet-scale video pretraining, and cross-embodiment transfer.',
    videoUrl: 'https://www.bilibili.com/video/BV1fSM6zSEui',
    eventUrl: 'https://lumina-embodied.ai/talks',
    publicationId: 'univla',
  },
  {
    id: 'synced-manipulation',
    title: 'Towards Foundation Models for Robotic Manipulation',
    nativeTitle: 'OpenDriveLab 布清文：迈向机器人操作的基础模型',
    venue: 'Synced (机器之心) × OpenDriveLab',
    date: 'Dec 2024',
    platform: 'Bilibili',
    duration: '17 min',
    summary:
      'Invited overview of OpenDriveLab’s robotic manipulation research trajectory across closed-loop visuomotor control (CLOVER) and dual-system VLAs.',
    videoUrl: 'https://www.bilibili.com/video/BV1rHqZYeECL',
    publicationId: 'clover',
  },
  {
    id: 'baai-neurips24-clover',
    title: 'Closed-Loop Visuomotor Control with Generative Expectation for Robotic Manipulation',
    nativeTitle: '智源社区 NeurIPS 2024 论文分享会 · CLOVER',
    venue: 'BAAI (北京智源研究院) · NeurIPS 2024 Paper Sharing',
    date: 'Dec 2024',
    platform: 'BAAI Live',
    duration: 'Live Replay',
    summary:
      'Live technical talk presenting CLOVER’s generative visual expectation planner and feedback-driven closed-loop manipulation controller.',
    videoUrl: 'https://event.baai.ac.cn/live/1032',
    eventUrl: 'https://event.baai.ac.cn/activities/864',
    publicationId: 'clover',
  },
  {
    id: 'aaai24-srformer',
    title: 'SRFormer: Text Detection Transformer with Incorporated Segmentation and Regression',
    venue: 'AAAI 2024 · Vancouver',
    date: 'Feb 2024',
    platform: 'Underline',
    duration: 'Conference Presentation',
    summary:
      'Official AAAI 2024 conference talk on empowering DETR-based scene text detection with synergistic segmentation supervision.',
    videoUrl:
      'https://underline.io/lecture/91752-srformer-text-detection-transformer-with-incorporated-segmentation-and-regression',
    publicationId: 'srformer',
  },
]

export const ACADEMIC_SERVICE = [
  'CVPR 2024–2026',
  'NeurIPS 2024–2026',
  'ICLR 2025–2027',
  'ICML 2025–2027',
]

export const HONORS = [
  {
    title: 'IROS 2025 Best Paper Award on Cognitive Robotics — Finalist',
    detail: 'AgiBot World Colosseo (Lead Core Contributor)',
    year: '2025',
  },
  {
    title: 'RoboMaster University Championship — National 1st & 2nd Prize',
    detail: 'Real-robot autonomous systems & embedded control engineering',
    year: '2021–2022',
  },
]
