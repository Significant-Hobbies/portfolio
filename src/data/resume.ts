/**
 * Public snapshot of the RolePatch master for the /resume pages,
 * their markdown agent surfaces, and the PDFs generated at build time
 * (src/lib/resume-pdf.ts). This is more detailed than `experience.ts`,
 * which is trimmed for the marketing pages.
 *
 * Three tracks share one pool of bullets: each bullet, project and skill
 * group lists the tracks it belongs to, so a fact is written once and every
 * résumé that uses it stays in sync. Project claims were checked against the
 * public repos (2026-10-04); keep them to what the repos can back up.
 */

import { site } from './site';

export const resumeTracks = ['ai-infra', 'backend', 'full-stack'] as const;
export type ResumeTrack = (typeof resumeTracks)[number];

const ALL: readonly ResumeTrack[] = resumeTracks;

type Tagged<T> = T & { tracks: readonly ResumeTrack[] };

export const resumeTrackMeta: Record<
  ResumeTrack,
  {
    label: string;
    headline: string;
    path: string;
    pdfPath: string;
    pdfFileName: string;
    summary: string;
  }
> = {
  'ai-infra': {
    label: 'AI infra',
    headline: 'Backend & Applied AI Engineer',
    path: site.resumeUrl,
    pdfPath: site.resumePdf,
    pdfFileName: 'Sarthak_Agrawal_Resume_AI_Infra.pdf',
    summary:
      'Backend and applied AI engineer with 4+ years in fintech. I own the Go backend for Polaris at Vault Wealth and built its internal advisor assistant. At FrontPage, I built a moderation agent and real-time market data systems.',
  },
  backend: {
    label: 'Backend',
    headline: 'Backend Software Engineer',
    path: '/resume/backend',
    pdfPath: '/resume-backend.pdf',
    pdfFileName: 'Sarthak_Agrawal_Resume_Backend.pdf',
    summary:
      'Backend engineer with 4+ years building Go and Node.js services. I own the financial planning backend at Vault Wealth. At FrontPage, I built the market data pipeline as the platform grew from 15K to 200K daily users.',
  },
  'full-stack': {
    label: 'Full stack',
    headline: 'Full-Stack Software Engineer',
    path: '/resume/full-stack',
    pdfPath: '/resume-full-stack.pdf',
    pdfFileName: 'Sarthak_Agrawal_Resume_Full_Stack.pdf',
    summary:
      'Backend-focused full-stack engineer with 4+ years building Go and Node.js services. I own the financial planning backend at Vault Wealth and shipped its React.js app in English and right-to-left Arabic.',
  },
};

/**
 * `tracks` decides which web résumés show a bullet; `pdf`, when set, narrows
 * which one-page PDFs also carry it (the web page is the full version).
 */
type Bullet = Tagged<{ text: string; pdf?: readonly ResumeTrack[] }>;

type Experience = {
  role: string;
  company: string;
  note: string;
  context?: string;
  period: string;
  bullets: Bullet[];
};

const experience: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'Vault Wealth',
    note: 'Peak XV-backed',
    context: 'Wealth-management fintech serving the UAE and Saudi Arabia',
    period: 'Feb 2025 — Present',
    bullets: [
      {
        text: 'Own the Go backend for Polaris, including APIs, scheduled jobs and financial projections.',
        tracks: ALL,
      },
      {
        text: 'Validated retirement projections against an independent simulation across 68 rolling 30-year periods.',
        tracks: ALL,
        pdf: ['ai-infra', 'backend'],
      },
      {
        text: 'Built the recommendation engine for Polaris. Its detail pages became Vault’s #1 source of advisor bookings. The engine computed previews in 18 ms per account, and all 1,416 previews tested matched the selected outcome.',
        tracks: ALL,
      },
      {
        text: 'Added plan replay and accounting checks that caught a seven-figure double count in a retirement projection.',
        tracks: ['ai-infra', 'backend'],
      },
      {
        text: 'Compared historical market crises across seven asset classes to test diversification assumptions.',
        tracks: ['ai-infra', 'backend'],
        pdf: [],
      },
      {
        text: 'Built Vera’s internal Slack assistant with retrieval, client data tools and human escalation. Evaluated financial summaries with advisors.',
        tracks: ALL,
        pdf: ['ai-infra', 'full-stack'],
      },
      {
        text: 'Integrated Lean open banking for the UAE and Saudi Arabia with signed webhooks and Temporal sync jobs, and built an in-house transaction-categorization pipeline for accurate spending analysis.',
        tracks: ['backend', 'full-stack'],
        pdf: ['backend'],
      },
      {
        text: 'Built a statement importer that uses an LLM to transcribe transactions and Go to check running balances. In testing, 893 of 895 transactions reconciled to the smallest currency unit.',
        tracks: ALL,
        pdf: ['ai-infra', 'full-stack'],
      },
      {
        text: 'Added direct GCC market-data feeds for Tadawul, ADX, DFM, and Nasdaq Dubai, plus 348 Saudi mutual funds the existing market-data vendor doesn’t cover, at no extra vendor cost.',
        tracks: ['backend'],
        pdf: [],
      },
      {
        text: 'Moved transaction processing to Temporal to resume work after restarts and trace timeouts.',
        tracks: ALL,
        pdf: ['backend'],
      },
      {
        text: 'Cut end-to-end release testing from about 80 minutes to 7 by fixing 48 failing tests and bringing all 315 to green.',
        tracks: ALL,
        pdf: ['backend', 'full-stack'],
      },
      {
        text: 'Translated the app into English and Arabic with right-to-left layout, taking hardcoded strings from 9,308 to 0 across 5,844 translation keys, with a build check that fails on untranslated text.',
        tracks: ['full-stack'],
      },
      {
        text: 'Migrated the React.js app from MUI to Tailwind, expanded Storybook and compared 78 screens across web and iOS.',
        tracks: ['full-stack'],
      },
    ],
  },
  {
    role: 'Software Engineer',
    company: 'FrontPage',
    note: 'YC S’21',
    period: 'Jan 2022 — Jan 2025',
    bullets: [
      {
        text: 'Built a Go and Kafka pipeline for live prices and replay as FrontPage grew from 15K to 200K daily users.',
        tracks: ALL,
      },
      {
        text: 'Built a moderation agent with retrieval and reranking. On a busy day, about 300–400 of 8,000 queries reached moderators.',
        tracks: ALL,
      },
      {
        text: 'When personalized ranking failed to increase feed swipes, we moved recommendations to post detail pages. Visits to those pages rose 2.4×.',
        tracks: ALL,
        pdf: ALL,
      },
      {
        text: 'Batched session refreshes and split Redis session state to reduce database reads.',
        tracks: ALL,
        pdf: ['backend'],
      },
      {
        text: 'Cached rendered HTML in Redis to speed up page loads.',
        tracks: ALL,
        pdf: [],
      },
      {
        text: 'Helped migrate services from Python to Node.js and built a stock fundamentals service using Prisma and MySQL.',
        tracks: ALL,
        pdf: [],
      },
      {
        text: 'Launched a news feed with read history and last-visit tracking using RudderStack and ClickHouse.',
        tracks: ALL,
        pdf: [],
      },
      {
        text: 'Served unread-news and global-notification counts in O(1) time and space using Redis.',
        tracks: ['backend', 'full-stack'],
        pdf: [],
      },
      {
        text: 'Designed real-time stock-tick delivery over Socket.IO with room-based, in-memory, and Redis-backed subscription modes, connected to web clients through window events.',
        tracks: ALL,
      },
      {
        text: 'Moved notification delivery to Firebase topics to avoid sending device tokens in batches.',
        tracks: ['backend', 'full-stack'],
        pdf: ['full-stack'],
      },
      {
        text: 'Integrated Razorpay payments in Node.js.',
        tracks: ['backend', 'full-stack'],
      },
    ],
  },
  {
    role: 'Co-Founder & CTO',
    company: 'Stumble App',
    note: 'Part-time, intermittent',
    period: 'Feb 2023 — Aug 2024',
    bullets: [
      {
        text: 'Led engineering for a private beta with about 50 users. Built discovery and chat with Node.js, Redis GEO and PostgreSQL.',
        tracks: ALL,
        pdf: ALL,
      },
      {
        text: 'Contributed to Flutter onboarding and photo uploads. Our YC Winter 2024 application ranked in the top 10% reviewed.',
        tracks: ALL,
        pdf: [],
      },
    ],
  },
];

type Project = Tagged<{
  name: string;
  tagline: string;
  stack: string;
  href?: string;
  bullets: Bullet[];
}>;

const projects: Project[] = [
  {
    name: 'PostTrainLLM',
    tagline: 'Local model training, tool use and evaluation',
    stack: 'Swift/MLX, Python, TypeScript/WebGPU, C++/WASM',
    href: 'https://github.com/PostTrainLLM/posttrainllm',
    tracks: ['ai-infra', 'backend'],
    bullets: [
      {
        text: 'Built a Swift and MLX pipeline for local model training, evaluation and serving. Rejected an intent router when accuracy fell from 95.5% on familiar examples to 57.1% on 63 fresh synthetic requests.',
        tracks: ['ai-infra', 'backend'],
        pdf: [],
      },
      {
        text: 'Built a tool-calling runtime with step limits, per-tool timeouts, bounded output and JSONL traces for debugging multi-step runs.',
        tracks: ['ai-infra', 'backend'],
      },
      {
        text: 'Fine-tuned a 4B model on 99 tool traces. It solved 38 of 40 file tasks, up from 24, but accuracy on 52 other tasks fell from 59.6% to 42.3%.',
        tracks: ['ai-infra'],
      },
    ],
  },
  {
    name: 'CodeVetter',
    tagline: 'Local-first verification layer for agent-generated code',
    stack: 'Rust, SQLite, SwiftUI, MCP',
    href: 'https://github.com/Codevetter/codevetter',
    tracks: ALL,
    bullets: [
      {
        text: 'Built a Rust CLI and SwiftUI app that run tests against AI-generated changes and store the results alongside review findings.',
        tracks: ALL,
        pdf: ['ai-infra', 'full-stack'],
      },
      {
        text: 'Built a read-only MCP server with concurrency limits and audit history. Median query latency was about 2.2 ms on a 10,000-event test dataset.',
        tracks: ['ai-infra', 'backend'],
      },
    ],
  },
  {
    name: 'Free AI',
    tagline: 'Model gateway',
    stack: 'TypeScript, Hono, Cloudflare Workers',
    href: 'https://github.com/sass-maker/free-ai/blob/main/src/state/health-do.ts',
    tracks: ['backend', 'ai-infra'],
    bullets: [
      {
        text: 'Built a gateway that checks tool and JSON support, temporarily skips unhealthy models and retries failed requests with an eligible alternative.',
        tracks: ['backend', 'ai-infra'],
        pdf: ['backend'],
      },
    ],
  },
  {
    name: 'Knowledge Base',
    tagline: 'Cited retrieval for agents',
    stack: 'TypeScript, D1, Vectorize',
    href: 'https://github.com/sass-maker/knowledge-base/blob/main/cloudflare/worker/src/query.ts',
    tracks: ['ai-infra'],
    bullets: [
      {
        text: 'Scoped search to each project’s corpus and returned ranked excerpts with citations. Added a check for answer terms missing from the evidence.',
        tracks: ['ai-infra'],
        pdf: ['ai-infra'],
      },
    ],
  },
  {
    name: 'SWE Interview Prep',
    tagline: 'Offline edits and recovery',
    stack: 'React, TypeScript',
    href: 'https://github.com/Significant-Hobbies/swe-interview-prep/blob/main/src/lib/recordSync.ts',
    tracks: ['backend', 'full-stack'],
    bullets: [
      {
        text: 'Saved pending edits with stable IDs before sending them. Added regression tests for switching exercises and restoring saved code without overwriting new work.',
        tracks: ['backend', 'full-stack'],
        pdf: ['full-stack'],
      },
    ],
  },
  {
    name: 'RolePatch',
    tagline: 'Résumé editor',
    stack: 'Next.js, React, Cloudflare Workers',
    href: 'https://rolepatch.com/',
    tracks: ['full-stack'],
    bullets: [
      {
        text: 'Built a guest workflow to tailor a résumé, review the diff, save progress locally and export a document without signing up.',
        tracks: ['full-stack'],
        pdf: ['full-stack'],
      },
    ],
  },
  {
    name: 'High Signal',
    tagline: 'Python ingestion and failure handling',
    stack: 'Python',
    href: 'https://sarthakagrawal.dev/blog/high-signal-generation-failures',
    tracks: ['backend', 'ai-infra'],
    bullets: [
      {
        text: 'After 391 events produced no drafts, separated generation outages from editorial decisions and classified provider failures for retry.',
        tracks: ['backend', 'ai-infra'],
        pdf: [],
      },
    ],
  },
];

const skills: Tagged<{ label: string; items: string }>[] = [
  {
    label: 'Languages',
    items: 'Go, Python, TypeScript/JavaScript, Rust, C/C++',
    tracks: ['ai-infra', 'backend'],
  },
  {
    label: 'Languages',
    items: 'TypeScript/JavaScript, Go, Python, Dart, Swift',
    tracks: ['full-stack'],
  },
  {
    label: 'LLM & Agents',
    items:
      'OpenAI-compatible APIs, function/tool calling, MCP, agent orchestration, RAG, embeddings/vector search, evaluation, local inference (MLX)',
    tracks: ['ai-infra'],
  },
  {
    label: 'Web & Data',
    items:
      'Node.js, REST APIs, Kafka, Protocol Buffers, Temporal, MySQL, PostgreSQL, Redis, Milvus, React.js',
    tracks: ['ai-infra', 'backend'],
  },
  {
    label: 'Frontend & Mobile',
    items: 'React.js, Next.js, Astro, Tailwind CSS, MUI, Socket.IO, Flutter',
    tracks: ['full-stack'],
  },
  {
    label: 'Backend & Data',
    items:
      'Node.js, REST APIs, Prisma, MySQL, PostgreSQL/PostGIS, Redis, Kafka, Temporal, ClickHouse, BigQuery',
    tracks: ['full-stack'],
  },
  {
    label: 'AI',
    items: 'RAG, embeddings, OpenAI APIs, MCP',
    tracks: ['backend', 'full-stack'],
  },
  {
    label: 'Infrastructure',
    items:
      'Linux, Docker, Kubernetes, AWS, GCP, Cloudflare Workers, Prometheus, GitHub Actions',
    tracks: ['ai-infra', 'backend'],
  },
  {
    label: 'Infrastructure',
    items:
      'Docker, AWS, GCP, Cloudflare Pages/Workers, Firebase (FCM), GitHub Actions',
    tracks: ['full-stack'],
  },
];

const resumeEducation = {
  school: 'Manipal Institute of Technology',
  degree: 'B.Tech, Computer Science and Engineering',
  period: 'Aug 2018 — Jul 2022',
  detail:
    'Coursework: Algorithms, Data Structures, DBMS, OOP, Operating Systems, Computer Networks. Built several internal college portals (recommendations, placement, fest, library management).',
};

const has = (item: { tracks: readonly ResumeTrack[] }, track: ResumeTrack) =>
  item.tracks.includes(track);

export type ResumeMedium = 'web' | 'pdf';

export function getResume(track: ResumeTrack, medium: ResumeMedium = 'web') {
  const keep = (bullet: Bullet) =>
    has(bullet, track) &&
    (medium === 'web' || (bullet.pdf ?? bullet.tracks).includes(track));
  return {
    track,
    ...resumeTrackMeta[track],
    experience: experience.map((job) => ({
      role: job.role,
      company: job.company,
      note: job.note,
      context: job.context,
      period: job.period,
      bullets: job.bullets.filter(keep).map((b) => b.text),
    })),
    projects: projects
      .filter((p) => has(p, track))
      .map((p) => ({
        name: p.name,
        tagline: p.tagline,
        stack: p.stack,
        href: p.href,
        bullets: p.bullets.filter(keep).map((b) => b.text),
      }))
      .filter((p) => p.bullets.length > 0),
    skills: skills
      .filter((s) => has(s, track))
      .map(({ label, items }) => ({ label, items })),
    education: resumeEducation,
  };
}
