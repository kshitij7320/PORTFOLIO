import { ArchitectureNode, ExperienceItem, ProjectData, TechBadge } from '../types';

export const PERSONAL_INFO = {
  name: 'Kshitij Himanshu',
  alias: 'kshitij7320',
  title: 'Software Development Engineer',
  subtitle: 'Full-Stack & Systems Developer',
  headline: 'Building scalable distributed web applications & high-throughput systems.',
  status: 'Available for SDE / Full-Stack Roles',
  location: 'Noida, India / Remote',
  phone: '+91-8789791324',
  email: 'kshitij.mern@gmail.com',
  github: 'https://github.com/kshitij7320',
  linkedin: 'https://linkedin.com/in/kshitij-himanshu',
  resumeUrl: '#resume',
  pgpKey: '4A9F 183C E77D B214',
  commitHash: 'sha256:7f4a9b91c0e3d248b1',
  summary:
    'Systems-focused Software Development Engineer with deep expertise in full-stack architecture, high-concurrency microservices, and in-memory caching. Proven track record of shipping platforms handling 30,000+ active users and reducing end-to-end API latencies by up to 40%.'
};

export const CORE_TECH_BADGES: TechBadge[] = [
  { name: 'React.js', category: 'frontend', level: 'Advanced' },
  { name: 'TypeScript', category: 'core', level: 'Production' },
  { name: 'Node.js', category: 'backend', level: 'Advanced' },
  { name: 'Express.js', category: 'backend', level: 'Advanced' },
  { name: 'MongoDB', category: 'database', level: 'Production' },
  { name: 'Redis', category: 'database', level: 'In-Memory Cache' },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Advanced' },
  { name: 'Docker', category: 'infra', level: 'Containerization' },
  { name: 'AWS', category: 'infra', level: 'Cloud S3/EC2' },
  { name: 'Next.js', category: 'frontend', level: 'SSR/SSG' },
];

export const QUANTIFIED_HIGHLIGHTS = [
  {
    metric: '30,000+',
    label: 'Active Users Served',
    detail: 'Across production web applications with 99.9% uptime'
  },
  {
    metric: '500+',
    label: 'DSA Problems Solved',
    detail: 'LeetCode, CodeChef & HackerRank with focus on Graphs & DP'
  },
  {
    metric: '18% - 25%',
    label: 'API Latency Cut',
    detail: 'Achieved through schema indexing and Redis caching layers'
  }
];

export const DSA_COMPETENCIES = [
  {
    name: 'Graph Algorithms',
    score: 94,
    detail: 'BFS, DFS, Dijkstra, Disjoint Set Union, Topo Sort',
    solved: '140+ problems'
  },
  {
    name: 'Dynamic Programming',
    score: 88,
    detail: 'Memoization, Tabulation, 2D/3D States, Knapsack, Trees',
    solved: '160+ problems'
  },
  {
    name: 'System Design & Concurrency',
    score: 86,
    detail: 'Caching strategies, Rate limiting, Partitioning, REST APIs',
    solved: 'Architectural Specs'
  },
  {
    name: 'Data Structures (Trees/Heaps)',
    score: 92,
    detail: 'Trie, Segment Trees, Priority Queues, Binary Search',
    solved: '200+ problems'
  }
];

export const TELEMETRY_METRICS = [
  {
    label: 'Global Users Served',
    value: '30,000+',
    change: '+18% MoM',
    subtext: 'High-availability user sessions logged',
    trend: 'up' as const
  },
  {
    label: 'Query Latency Reduction',
    value: '40%',
    change: '-22ms avg',
    subtext: 'Optimized via Redis key-value caching',
    trend: 'up' as const
  },
  {
    label: 'Service Availability',
    value: '99.9%',
    change: 'Zero Sev-1',
    subtext: 'Deployed across microservices & cloud instances',
    trend: 'neutral' as const
  }
];

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'client',
    title: 'Client WebRTC',
    subtitle: '15 FPS MediaPipe Pipeline',
    type: 'client',
    latency: '< 8ms',
    specs: {
      protocol: 'WebRTC / MediaStream API',
      throughput: '15 Frames / sec',
      tradeoff: 'Offloads video decoding & ML tensor math to client GPU via WebGL/WASM instead of congesting backend bandwidth.',
      description: 'Captures user video locally, extracts 468 facial landmark vectors using MediaPipe, and drops raw video bytes to preserve privacy and reduce server overhead.'
    }
  },
  {
    id: 'gateway',
    title: 'JWT / Auth Guard',
    subtitle: 'Zero-Trust Edge Middleware',
    type: 'gateway',
    latency: '1.2ms',
    specs: {
      protocol: 'HTTPS / Bearer Auth',
      throughput: '5,000 req/sec',
      tradeoff: 'Stateless JWT verification with Redis token-revocation list for instant session invalidation.',
      description: 'Inspects headers, decodes cryptographic signatures, validates rate-limiting quotas, and prevents rogue payloads.'
    }
  },
  {
    id: 'cache',
    title: 'Redis Cache Layer',
    subtitle: 'In-Memory State & Vector Lookup',
    type: 'cache',
    latency: '0.8ms',
    specs: {
      hitRate: '91.4% Hit Ratio',
      protocol: 'RESP3 / In-Memory KV',
      throughput: '100,000 ops/sec',
      tradeoff: 'Sub-millisecond read access with 3600s TTL cache invalidation vs memory consumption constraints.',
      description: 'Caches frequently generated audio recommendations and song mood vector clusters, preventing redundant DB queries.'
    }
  },
  {
    id: 'controller',
    title: 'Node.js Express Controller',
    subtitle: 'Vector Match & Engine Orchestrator',
    type: 'service',
    latency: '12.4ms',
    specs: {
      protocol: 'Event Loop Non-blocking I/O',
      throughput: '1,200 concurrent sessions',
      tradeoff: 'Single-threaded async worker architecture with clustered processes for maximum throughput.',
      description: 'Coordinates emotion vector classification, fetches corresponding Spotify/Audio streams, and formats optimized JSON payloads.'
    }
  },
  {
    id: 'storage',
    title: 'MongoDB / ImageKit Persistence',
    subtitle: 'Compound-Indexed Cold Storage',
    type: 'storage',
    latency: '18.6ms',
    specs: {
      protocol: 'WiredTiger / TLS CDN',
      throughput: 'p99 < 25ms',
      tradeoff: 'Document-oriented flexible schema with secondary B-Tree indexing on emotion tags and user metadata.',
      description: 'Stores historical telemetry, user playlists, and assets optimized via ImageKit CDN compression reducing payloads by 35%.'
    }
  }
];

export const MOODIFY_PROJECT: ProjectData = {
  id: 'moodify',
  title: 'Moodify: Real-Time AI Audio Engine',
  tagline: 'Emotion-responsive acoustic streaming engine with client-side vision inference',
  badge: 'Primary Case Study • Real-Time AI',
  problem:
    'Streaming high-resolution raw video feeds directly to server-side computer vision models caused massive bandwidth bottlenecks, high AWS GPU infrastructure costs ($1,200+/mo), and 350ms+ latency per frame, severely degrading user immersion.',
  solution:
    'Architected an edge-native ML pipeline: shifted MediaPipe face-mesh landmark processing directly into client WebAssembly/WebGL running at 15 FPS. Extracted normalized 3D facial vectors [valence, arousal, dominance] client-side and dispatched lightweight 2KB JSON telemetry to an Express.js backend coupled with Redis vector-keyed caching.',
  results: [
    'Cut recommendation inference latency by 25% (from 380ms down to 142ms round-trip)',
    'Accelerated content retrieval by 40% for 1,000+ concurrent active listeners',
    'Eliminated 92% of server-bound video bandwidth overhead by offloading vision compute to the client',
    'Maintained 60 FPS UI responsiveness while running simultaneous WebGL audio visualizers'
  ],
  metrics: [
    { label: 'Inference Latency Cut', value: '-25%' },
    { label: 'Content Retrieval Boost', value: '+40%' },
    { label: 'FPS Target Met', value: '15 FPS' },
    { label: 'Concurrent Listeners', value: '1,000+' }
  ],
  tags: ['WebRTC', 'MediaPipe', 'React.js', 'Node.js', 'Express', 'Redis', 'MongoDB', 'Audio API'],
  githubUrl: 'https://github.com/kshitij7320',
  liveUrl: 'https://github.com/kshitij7320'
};

export const INSTA_SCALED_PROJECT: ProjectData = {
  id: 'insta-scaled',
  title: 'Insta-Like Scaled Social Platform',
  tagline: 'High-throughput photo-sharing social architecture with optimized I/O pipelines',
  badge: 'Microservices & Storage Architecture',
  problem:
    'Unoptimized media payloads degraded mobile time-to-first-byte (TTFB), while unindexed query bottlenecks in social graph lookups caused database connection saturation during concurrent feed refreshes.',
  solution:
    'Engineered 8 RESTful API services with strict Mongoose compound indexing (userId + createdAt). Designed an asynchronous upload pipeline integrating Multer memory-storage with ImageKit automated WebP transcoding, and implemented Redis-backed token revocation blacklisting.',
  results: [
    'Reduced media payload sizes by 35% via dynamic ImageKit WebP lossy optimization',
    'Cut unauthorized login attempts by 38% utilizing in-memory Redis JWT blacklisting',
    'Decreased feed query execution time from 110ms to 24ms across 50,000+ test records',
    'Engineered robust error-handling middleware preventing unhandled promise rejections'
  ],
  metrics: [
    { label: 'Payload Reduction', value: '35%' },
    { label: 'Auth Exploit Cut', value: '38%' },
    { label: 'RESTful Endpoints', value: '8 APIs' },
    { label: 'DB Query Cut', value: '-78%' }
  ],
  tags: ['React', 'Express.js', 'MongoDB', 'Redis', 'Multer', 'ImageKit', 'JWT Security'],
  githubUrl: 'https://github.com/kshitij7320',
  liveUrl: 'https://github.com/kshitij7320'
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'coding-club',
    role: 'Software Development Engineer Intern',
    company: 'Coding Club India',
    period: '2025',
    status: 'completed',
    highlights: [
      'Engineered and shipped 5 core production modules across user management and interactive contest modules.',
      'Diagnosed and resolved 15+ complex state synchronization and asynchronous API race conditions.',
      'Refactored Express.js middleware logging and centralized validation, decreasing production API error rates by 12%.'
    ],
    metrics: ['5 Shipped Modules', '15+ Fixed Race Conditions', '-12% Error Rate'],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'State Architecture']
  },
  {
    id: 'bluestock-ipo',
    role: 'SDE-1 Intern (IPO Engine & FinTech)',
    company: 'Bluestock Fintech',
    period: 'Jun 2025 - Jul 2025',
    status: 'completed',
    highlights: [
      'Engineered high-fidelity IPO analytics dashboard using React.js, Tailwind CSS, Node.js, and Express.js.',
      'Constructed optimized REST endpoints delivering prospectus metrics, bidding timelines, and subscription quotas.',
      'Achieved seamless cross-browser responsiveness and sub-50ms render times across complex data tables.'
    ],
    metrics: ['Sub-50ms Table Renders', 'High Fidelity FinTech UI', 'RESTful Data Pipes'],
    tags: ['React.js', 'Express.js', 'FinTech Analytics', 'Tailwind CSS', 'Node.js']
  },
  {
    id: 'bluestock-exchange',
    role: 'SDE-1 Intern (Stock Exchange Feeds)',
    company: 'Bluestock Fintech',
    period: 'Nov 2024 - Dec 2024',
    status: 'completed',
    highlights: [
      'Developed real-time stock exchange visualization interface utilizing Python, Django, and modern CSS.',
      'Integrated live streaming price feeds and historical candlestick chart synchronization.',
      'Implemented defensive error recovery mechanisms for volatile market streaming interruptions.'
    ],
    metrics: ['Real-Time Stream Sync', 'Zero-Crash Socket Fallback', 'Django REST'],
    tags: ['Python', 'Django', 'WebSocket / Live Feeds', 'Financial Engineering']
  }
];

export const TERMINAL_SUGGESTIONS = [
  'whoami',
  'cat skills.json',
  'run-healthcheck',
  'view-contact',
  'projects',
  'clear',
  'help'
];
