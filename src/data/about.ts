export type AboutPart = { text: string; emphasis?: boolean; href?: string };
export const aboutParagraphs: AboutPart[][] = [
  [
    { text: 'I build financial software and AI agents at ' },
    { text: 'Vault Wealth', emphasis: true },
    {
      text: '. I own the Go backend for Polaris. Its recommendation pages became our leading source of advisor bookings. I also built Vera, our internal Slack assistant for advisors.',
    },
  ],
  [
    { text: 'At ' },
    { text: 'FrontPage', emphasis: true },
    {
      text: ', I built market data systems as daily users grew from 15,000 to 200,000. I also built the moderation agent and personalized ranking. When home-feed swipes stayed flat, we moved recommendations to post-detail pages. Visits rose 2.4×.',
    },
  ],
  [
    { text: 'I was Co-Founder & CTO of ' },
    { text: 'Stumble', href: '/work/stumble' },
    {
      text: ', a part-time venture we took to private beta with about 50 people.',
    },
  ],
  [
    { text: 'My ' },
    { text: 'independent projects', href: '/projects' },
    {
      text: ' explore what happens when AI agents use tools, make mistakes or encounter unfamiliar tasks. AI agents help me maintain this site.',
    },
  ],
];

export const toolbox = [
  { group: 'Languages', items: ['Go', 'TypeScript', 'JavaScript', 'Python'] },
  {
    group: 'Backend',
    items: ['Node.js', 'REST APIs', 'Protocol Buffers', 'Microservices'],
  },
  {
    group: 'Distributed & Real-time',
    items: ['Apache Kafka', 'Temporal', 'Socket.io', 'Queue batching'],
  },
  {
    group: 'AI / LLM',
    items: ['RAG', 'OpenAI APIs', 'BERT embeddings', 'Milvus', 'GPT'],
  },
  {
    group: 'Data',
    items: [
      'MySQL',
      'PostgreSQL',
      'Redis',
      'ClickHouse',
      'Elasticsearch',
      'BigQuery',
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Prometheus'],
  },
];
