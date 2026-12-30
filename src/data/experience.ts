/** Career timeline — drives the "Trajectory" section on home & /about. */

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  /** Small chip next to the company, e.g. an investor or batch. */
  tag?: string;
  period: string;
  /** Set true for the current role — renders a live "active" indicator. */
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'Vault Wealth',
    tag: 'Peak XV-backed',
    period: 'Feb 2025 — Present',
    current: true,
    summary:
      'Backend services and reliability infrastructure for a wealth-management platform serving the UAE and Saudi Arabia — financial planning, durable workflows, and the systems they run on.',
    highlights: [
      'Built and own the Go financial-planning backend for the UAE and Saudi markets, including its projection, recommendation, and data-import engines.',
      'Led Polaris recommendations from design through development. The detail pages became our leading source of advisor bookings.',
      'Moved transaction processing to Temporal so workflows could resume after pod restarts and we could trace recurring timeouts.',
      'Built Vera’s internal Slack assistant for advisors, including retrieval, client context and escalation.',
    ],
    stack: ['Go', 'MySQL', 'Temporal', 'React', 'Tailwind'],
  },
  {
    role: 'Software Engineer',
    company: 'FrontPage',
    tag: 'YC S’21',
    period: 'Jan 2022 — Jan 2025',
    summary:
      'Backend and data infrastructure for a fast-growing fintech social product — real-time market data, personalized feeds, and the AI systems layered on top.',
    highlights: [
      'Built a real-time stock-data pipeline with Go, Kafka and Protocol Buffers — as the platform grew from about 15K to 200K daily users.',
      'When personalized ranking failed to increase feed swipes, we moved recommendations to post detail pages. Visits to those pages rose 2.4×.',
      'Built a moderation agent that reranked policy passages and escalated unresolved questions to a human.',
      'Batched session refreshes and used Redis for unread counts and HTML caching.',
      'Helped migrate services from Python to Node.js and integrated Razorpay payments.',
      'Designed real-time stock ticks over Socket.io with room-based, in-memory and Redis-backed subscription modes.',
    ],
    stack: [
      'Go',
      'Kafka',
      'Node.js',
      'Redis',
      'Milvus',
      'ClickHouse',
      'BigQuery',
    ],
  },
  {
    role: 'Co-Founder & CTO (part-time)',
    company: 'Stumble App',
    companyUrl: 'https://www.linkedin.com/company/stumble-app/',
    period: 'Feb 2023 — Aug 2024',
    summary:
      'My co-founder and I built a location-based dating app and ran a private beta in one residence. I worked on it intermittently alongside my job.',
    highlights: [
      'I built the backend. Redis GEO found nearby profiles, and PostgreSQL stored matches and conversations. I also worked on Flutter onboarding, photo uploads and compliments.',
      'Y Combinator ranked our Winter 2024 application in the top 10% of applications reviewed.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis GEO', 'Flutter'],
  },
];

/** Education — shown on the /about page. */
export const education = {
  school: 'Manipal Institute of Technology',
  degree: 'B.Tech, Computer Science and Engineering',
  period: 'Aug 2018 — Jul 2022',
};
