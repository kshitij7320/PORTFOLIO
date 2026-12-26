import {
  ArchitectureBlueprint,
  ArchitectureNode,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProjectData,
  ShowcaseProject,
  TechBadge,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Kshitij Himanshu',
  alias: 'kshitij7320',
  title: 'Software Development Engineer',
  subtitle: 'Full-Stack, Distributed Systems & GenAI Developer',
  experience: '1 Year Experience',
  headline: 'Building scalable full-stack platforms, resilient backends & production GenAI workflows.',
  status: 'Immediate Joiner (≤15 Days) • Open to SDE Roles',
  location: 'Noida, India / Remote',
  phone: '+91-8789791324',
  email: 'kshitij.mern@gmail.com',
  github: 'https://github.com/kshitij7320',
  linkedin: 'https://www.linkedin.com/in/kshitij-himanshu/',
  portfolioUrl: 'https://www.portfoliokshitij.online/',
  repoCount: '46+',
  resumeUrl: '#resume',
  pgpKey: '4A9F 183C E77D B214',
  commitHash: 'sha256:7f4a9b91c0e3d248b1',
  summary:
    'Full-Stack Software Development Engineer (SDE) with 1 year of hands-on experience delivering end-to-end production web applications as a Freelance Full-Stack SDE for multiple organizations (Jun 2026 – Present) and previously as an SDE Intern at Coding Club India (Jan 2026 – Sep 2026). Core stack spans TypeScript, JavaScript (ES6+), React.js, Redux Toolkit, Zustand, Tailwind CSS, Node.js, Express.js, NestJS, PostgreSQL, MongoDB, Redis, and Docker. Shipped platforms serving 30,000+ users, cut API latency by 18%–40% and production errors by 12%, engineered GenAI systems with LangChain, LangGraph & RAG (Pinecone), and solved 500+ DSA problems.',
};

export const CORE_TECH_BADGES: TechBadge[] = [
  { name: 'React.js', category: 'frontend', level: 'Advanced' },
  { name: 'TypeScript', category: 'core', level: 'Production' },
  { name: 'Node.js', category: 'backend', level: 'Advanced' },
  { name: 'Express.js', category: 'backend', level: 'Advanced' },
  { name: 'NestJS', category: 'backend', level: 'Microservices' },
  { name: 'PostgreSQL', category: 'database', level: 'Relational SQL' },
  { name: 'MongoDB', category: 'database', level: 'Mongoose ODM' },
  { name: 'Redis', category: 'database', level: 'ioredis Cache' },
  { name: 'Redux & Zustand', category: 'frontend', level: 'State Mgmt' },
  { name: 'Tailwind CSS', category: 'frontend', level: 'Advanced' },
  { name: 'Docker', category: 'infra', level: 'Sandboxes & Compose' },
  { name: 'LangChain / RAG', category: 'genai', level: 'LangGraph & LLMs' },
  { name: 'Socket.io', category: 'backend', level: 'Real-Time' },
  { name: 'AWS', category: 'infra', level: 'EC2 / S3' },
];

export const TECHNICAL_SKILLS_MATRIX = {
  languages: ['JavaScript (ES6+, OOP)', 'TypeScript', 'SQL', 'HTML5', 'CSS3 / SCSS'],
  frontend: [
    'React.js',
    'Redux Toolkit',
    'Zustand',
    'Next.js',
    'React Router',
    'Tailwind CSS v4',
    'Material UI',
    'Bootstrap',
    'Recharts',
    'Vite',
  ],
  backend: [
    'Node.js',
    'Express.js',
    'NestJS',
    'RESTful APIs',
    'GraphQL',
    'Socket.io / WebSockets',
    'JWT / OAuth / RBAC',
    'Zod & Express-Validator',
    'Swagger / OpenAPI',
  ],
  databases: [
    'PostgreSQL 16',
    'MongoDB (Mongoose)',
    'Redis (ioredis)',
    'MySQL',
    'Pinecone Vector DB',
    'WAL Persistence',
    'Compound Indexing',
  ],
  genai: [
    'LangChain',
    'LangGraph',
    'RAG Pipelines',
    'Google Gemini API',
    'Mistral & Cohere',
    'Tavily Web Search',
    'MediaPipe & Transformer.js',
  ],
  devopsAndTesting: [
    'Docker & Docker Compose',
    'AWS (EC2, S3)',
    'GitHub Actions CI/CD',
    'Vitest & Supertest',
    'Jest & Postman',
    'Vercel / Netlify / Render',
    'Nginx & Linux CLI',
  ],
};

export const QUANTIFIED_HIGHLIGHTS = [
  {
    metric: '30,000+',
    label: 'Active Users Served',
    detail: 'Across production platforms with 99.9% service availability',
  },
  {
    metric: '500+',
    label: 'DSA Problems Solved',
    detail: 'LeetCode, CodeChef, HackerRank, InterviewBit & SPOJ',
  },
  {
    metric: '18% – 40%',
    label: 'API & Query Latency Cut',
    detail: 'Via composite SQL/Mongoose indexing and Redis (ioredis) caching',
  },
];

export const DSA_COMPETENCIES = [
  {
    name: 'Graph Algorithms',
    score: 94,
    detail: 'BFS, DFS, Dijkstra, Disjoint Set Union, Topo Sort',
    solved: '140+ problems',
  },
  {
    name: 'Dynamic Programming',
    score: 88,
    detail: 'Memoization, Tabulation, 2D/3D States, Knapsack, Trees',
    solved: '160+ problems',
  },
  {
    name: 'System Design & Concurrency',
    score: 89,
    detail: 'Transactional Outbox, SKIP LOCKED, WAL, Redis Caching, RBAC',
    solved: 'Production Specs',
  },
  {
    name: 'Data Structures (Trees/Heaps)',
    score: 92,
    detail: 'Trie, Segment Trees, Priority Queues, Binary Search',
    solved: '200+ problems',
  },
];

export const TELEMETRY_METRICS = [
  {
    label: 'Global Users Served',
    value: '30,000+',
    change: '2 Platforms',
    subtext: 'High-availability production sessions logged',
    trend: 'up' as const,
  },
  {
    label: 'Query Latency Reduction',
    value: '40%',
    change: '-18% API avg',
    subtext: 'Optimized via Redis (ioredis) & compound indexes',
    trend: 'up' as const,
  },
  {
    label: 'Repositories Shipped',
    value: '46+',
    change: '99.9% SLA',
    subtext: 'MERN, NestJS, Docker Judge & GenAI systems',
    trend: 'neutral' as const,
  },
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
      tradeoff:
        'Offloads video decoding & ML tensor math to client GPU via WebGL/WASM instead of congesting backend bandwidth.',
      description:
        'Captures user video locally, classifies 6 facial expression categories across 468 landmarks using MediaPipe, and drops raw video bytes for privacy.',
    },
  },
  {
    id: 'gateway',
    title: 'JWT / RBAC Auth Guard',
    subtitle: 'Zero-Trust Edge Middleware',
    type: 'gateway',
    latency: '1.2ms',
    specs: {
      protocol: 'HTTPS / HTTP-Only Cookie & Bearer',
      throughput: '5,000 req/sec',
      tradeoff:
        'Stateless JWT verification paired with Redis token-revocation blacklist (-38% unauthorized login attempts).',
      description:
        'Enforces Zod/express-validator schemas, bcrypt credential checks, role-based access control, and token blacklisting across auth flows.',
    },
  },
  {
    id: 'cache',
    title: 'Redis (ioredis) Cache',
    subtitle: 'In-Memory Session & Query Store',
    type: 'cache',
    latency: '0.8ms',
    specs: {
      hitRate: '91.4% Hit Ratio',
      protocol: 'RESP3 / ioredis KV',
      throughput: '1,000+ concurrent sessions',
      tradeoff:
        'Sub-millisecond read access (+40% content delivery speed) with TTL invalidation vs bounded memory footprint.',
      description:
        'Caches frequent MongoDB/PostgreSQL queries, user sessions, and mood-to-track recommendation clusters.',
    },
  },
  {
    id: 'controller',
    title: 'Node.js / NestJS Service Layer',
    subtitle: 'Async Orchestrator & Worker Queues',
    type: 'service',
    latency: '12.4ms',
    specs: {
      protocol: 'Non-blocking I/O & Outbox Workers',
      throughput: '1,200+ concurrent sessions',
      tradeoff:
        'Event-driven Express/NestJS controllers coupled with isolated Docker workers & LangGraph pipelines.',
      description:
        'Orchestrates business logic, ID3 audio metadata parsing (node-id3), LLM graph workflows, and centralized error handling (-12% error rate).',
    },
  },
  {
    id: 'storage',
    title: 'PostgreSQL / MongoDB & ImageKit',
    subtitle: 'Indexed Persistence & Cloud Media CDN',
    type: 'storage',
    latency: '18.6ms',
    specs: {
      protocol: 'PostgreSQL 16 / WiredTiger / CDN',
      throughput: 'p99 < 25ms',
      tradeoff:
        'EXPLAIN ANALYZE composite relational indexes & Mongoose pagination (-20% query latency) with ImageKit compression (-35% payload).',
      description:
        'Persists transactional records, multi-turn chat histories, and Multer + ImageKit compressed media assets (+30% delivery speed).',
    },
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'shodh-judge',
    tabLabel: 'Shodh Judge',
    systemName: 'Multi-Tenant Docker Sandbox Judge',
    slaLabel: 'API p99: ~38ms • Zero Escape',
    nodes: [
      {
        id: 'shodh-gateway',
        title: 'NestJS API & RBAC Guard',
        subtitle: 'Org Isolation + SHA-256 Idempotency',
        type: 'gateway',
        latency: '2.1ms',
        specs: {
          protocol: 'REST / OpenAPI + SHA-256 Key',
          throughput: 'Multi-Tenant Org Quotas',
          tradeoff:
            'Hashes payload + tenant + contest window via SHA-256 to guarantee idempotent submission ingestion during contest traffic spikes.',
          description:
            'Enforces organizer vs participant RBAC, contest lifecycle windows, and strict tenant boundary checks before accepting code submissions.',
        },
      },
      {
        id: 'shodh-outbox',
        title: 'PostgreSQL 16 Outbox Store',
        subtitle: 'Transactional Outbox + Immutable Suites',
        type: 'storage',
        latency: '6.4ms',
        specs: {
          protocol: 'ACID Tx / Composite Indexes',
          throughput: 'EXPLAIN ANALYZE Tuned',
          tradeoff:
            'Writes submission row and judge outbox event in a single ACID transaction, preventing dual-write split-brain between DB and queue.',
          description:
            'Pins every submission against an immutable problem & test-suite version snapshot so mid-contest problem edits never corrupt active runs.',
        },
      },
      {
        id: 'shodh-worker',
        title: 'SKIP LOCKED Lease Worker',
        subtitle: 'Monotonic Fencing Token Claimer',
        type: 'cache',
        latency: '1.8ms',
        specs: {
          protocol: 'FOR UPDATE SKIP LOCKED',
          throughput: 'Lock-Free Worker Pool',
          tradeoff:
            'Eliminates external broker operational overhead while monotonic fencing tokens reject stale results from zombie workers.',
          description:
            'Claims pending judge jobs atomically with bounded lease heartbeats and structured JSON correlation logging.',
        },
      },
      {
        id: 'shodh-sandbox',
        title: 'Ephemeral Docker Sandbox',
        subtitle: '--network none • Read-Only • Non-Root',
        type: 'service',
        latency: 'Isolated',
        specs: {
          protocol: 'Docker Engine Cgroups v2',
          throughput: 'CPU / Mem / PID Capped',
          tradeoff:
            'Cold container isolation (~120ms overhead) chosen over in-process execution to prevent fork-bombs, network exfiltration, and filesystem tampering.',
          description:
            'Executes untrusted user binaries inside disposable non-root containers with --network none, read-only rootfs, and strict PID/memory caps.',
        },
      },
      {
        id: 'shodh-icpc',
        title: 'ICPC Standings Aggregator',
        subtitle: 'Deterministic Penalty & Rank Engine',
        type: 'client',
        latency: '9.2ms',
        specs: {
          protocol: 'Composite B-Tree Read',
          throughput: 'Deterministic Tie-Break',
          tradeoff:
            'Computes penalty minutes + first-AC timestamps via composite PostgreSQL indexes for consistent leaderboard reads under load.',
          description:
            'Produces real-time ICPC contest standings verified by automated Vitest and Supertest integration test suites.',
        },
      },
    ],
  },
  {
    id: 'langgraph-ai',
    tabLabel: 'LangGraph AI',
    systemName: 'Multi-LLM Judge & Live Web RAG',
    slaLabel: 'TTFT: ~180ms • 3 Parallel LLMs',
    nodes: [
      {
        id: 'ai-client',
        title: 'React + Socket.io Stream UI',
        subtitle: 'Real-Time Markdown & Code Renderer',
        type: 'client',
        latency: '< 5ms',
        specs: {
          protocol: 'WebSocket / Socket.io',
          throughput: '60 FPS Token Render',
          tradeoff:
            'Persistent bi-directional WebSocket channel avoids HTTP polling overhead and renders highlight.js code blocks incrementally.',
          description:
            'Dispatches user prompts and renders side-by-side multi-model answers and cited web sources in real time.',
        },
      },
      {
        id: 'ai-auth',
        title: 'Zod & HTTP-Only JWT Guard',
        subtitle: 'Schema Validation + Session Security',
        type: 'gateway',
        latency: '1.4ms',
        specs: {
          protocol: 'HTTP-Only Cookie + Zod',
          throughput: 'Zero XSS Token Leak',
          tradeoff:
            'Strict Zod payload parsing + HTTP-only cookies block malformed prompt injection payloads and client-side token theft.',
          description:
            'Validates prompt constraints, bcrypt-authenticated user sessions, and Nodemailer-verified accounts.',
        },
      },
      {
        id: 'ai-rag',
        title: 'Tavily Web & Pinecone RAG',
        subtitle: 'Live Grounding + Vector Context',
        type: 'cache',
        latency: '64ms',
        specs: {
          hitRate: 'Top-K Semantic Chunks',
          protocol: 'Tavily REST + Vector Cosine',
          tradeoff:
            'Injects fresh web citations and Pinecone embeddings before LLM synthesis to eliminate knowledge-cutoff hallucinations.',
          description:
            'Retrieves live search snippets and document vectors, assembling a grounded context window for downstream models.',
        },
      },
      {
        id: 'ai-graph',
        title: 'LangGraph Parallel Fan-Out',
        subtitle: 'Gemini • Mistral • Cohere Graph',
        type: 'service',
        latency: 'Parallel',
        specs: {
          protocol: 'LangChain / LangGraph DAG',
          throughput: '3 Concurrent LLM Calls',
          tradeoff:
            'Executes all 3 model branches concurrently via Promise/Graph fan-out so total latency equals max(model) instead of sum(models).',
          description:
            'Orchestrates state transitions across Google Gemini, Mistral, and Cohere, then feeds outputs into an automated AI Judge node.',
        },
      },
      {
        id: 'ai-store',
        title: 'MongoDB Thread Persistence',
        subtitle: 'Multi-Turn History & Judge Verdicts',
        type: 'storage',
        latency: '14.2ms',
        specs: {
          protocol: 'Mongoose Indexed Docs',
          throughput: 'Persistent Chat DAGs',
          tradeoff:
            'Flexible document schema naturally stores variable-length multi-LLM responses, citations, and judge score breakdowns.',
          description:
            'Persists multi-turn conversation memory, model comparison verdicts, and user chat threads.',
        },
      },
    ],
  },
  {
    id: 'moodify-edge',
    tabLabel: 'Moodify Edge',
    systemName: '15 FPS WebRTC Vision & Audio Engine',
    slaLabel: 'P99 E2E: ~32ms • -25% Latency',
    nodes: ARCHITECTURE_NODES,
  },
];

export const MOODIFY_PROJECT: ProjectData = {
  id: 'moodify',
  title: 'Moodify: Real-Time AI Emotion Music Engine',
  tagline: 'AI music recommender detecting 6 facial emotion categories at 15 FPS via MediaPipe & WebRTC',
  badge: 'Primary Case Study • Real-Time AI',
  problem:
    'Streaming raw webcam frames to server-side vision models created severe bandwidth bottlenecks, high cloud GPU costs, and 350ms+ round-trip latency, while uncached database lookups slowed concurrent session recommendations.',
  solution:
    'Built a 4-module edge-native pipeline running MediaPipe facial-landmark detection via WebRTC at 15 FPS directly on the client across 6 expression categories. Paired a Node.js, Express.js, and MongoDB (Mongoose) backend with Redis (ioredis) query/session caching, Multer + node-id3 audio metadata parsing, JWT + bcrypt auth, and ImageKit cloud storage.',
  results: [
    'Shrank emotion-to-track recommendation latency by 25% per session via 15 FPS client-side inference',
    'Accelerated content delivery speed by 40% across 1,000+ concurrent user sessions with Redis (ioredis) caching',
    'Cut failed-login security incidents by 32% across 3 user-facing services using JWT, bcrypt, and session guards',
    'Automated audio ingestion with Multer uploads, node-id3 tag extraction, and ImageKit CDN asset delivery',
  ],
  metrics: [
    { label: 'Inference Latency Cut', value: '-25%' },
    { label: 'Content Delivery Boost', value: '+40%' },
    { label: 'Concurrent Sessions', value: '1,000+' },
    { label: 'Failed-Login Cut', value: '-32%' },
  ],
  tags: [
    'WebRTC (15 FPS)',
    'MediaPipe',
    'React.js',
    'SCSS',
    'Node.js',
    'Express.js',
    'Redis (ioredis)',
    'MongoDB',
    'ImageKit',
    'node-id3',
  ],
  githubUrl: 'https://github.com/kshitij7320',
  liveUrl: 'https://github.com/kshitij7320',
};

export const INSTA_SCALED_PROJECT: ProjectData = {
  id: 'insta-scaled',
  title: 'Insta-Like Scaled Social Platform',
  tagline: 'Production social media architecture serving 30,000+ users across 8 optimized RESTful APIs',
  badge: 'Microservices & Storage Architecture',
  problem:
    'Uncompressed user media degraded feed time-to-first-byte (TTFB), while unpaginated social-graph queries (posts, likes, comments, follow relationships) and stateless tokens risked latency spikes and session replay exploits.',
  solution:
    'Architected 8 production-grade RESTful APIs on Express.js, MongoDB, and Mongoose with compound schema indexing and cursor pagination (-20% API response time). Integrated Multer + ImageKit server-side image compression and hardened 3 auth flows with JWT, bcrypt, and Redis-backed token blacklisting.',
  results: [
    'Supported 30,000+ users across auth, profiles, posts, comments, likes, follow/unfollow, and news feed APIs',
    'Reduced average API response time by 20% via Mongoose schema optimization and paginated feed queries',
    'Boosted media delivery performance by 30% while shrinking image payload size by 35% via ImageKit + Multer',
    'Cut unauthorized login attempts by 38% across 3 authentication flows using Redis-backed JWT blacklisting',
  ],
  metrics: [
    { label: 'Image Payload Cut', value: '-35%' },
    { label: 'Media Delivery Boost', value: '+30%' },
    { label: 'Auth Exploit Cut', value: '-38%' },
    { label: 'API Latency Cut', value: '-20%' },
  ],
  tags: [
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'Redis',
    'ImageKit',
    'Multer',
    'JWT + Bcrypt',
  ],
  githubUrl: 'https://github.com/kshitij7320',
  liveUrl: 'https://github.com/kshitij7320',
};

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'shodh-a-code',
    title: 'Shodh a Code — Multi-Tenant Coding Contest Judge',
    period: 'Nov 2026',
    category: 'Systems & Backend',
    badge: 'NestJS • Docker Sandbox Judge',
    summary:
      'Multi-tenant competitive programming backend with strict organization isolation, RBAC (organizer vs participant), contest lifecycle windows, immutable problem/test-suite versioning, and deterministic ICPC standings.',
    highlights: [
      'Asynchronous judge worker executing code inside ephemeral, hardened Docker sandboxes (--network none, read-only, CPU/memory/PID limits, non-root).',
      'Engineered SHA-256 idempotency keys, transactional outbox jobs, and FOR UPDATE SKIP LOCKED lease claiming with monotonic fencing tokens.',
      'Tuned PostgreSQL 16 composite indexes via EXPLAIN ANALYZE; documented with Swagger/OpenAPI and tested with Vitest & Supertest.',
    ],
    metrics: ['Hardened Docker Judge', 'SKIP LOCKED Fencing', 'Vitest + Supertest'],
    tags: ['TypeScript', 'NestJS', 'PostgreSQL 16', 'Docker', 'RBAC', 'Swagger/OpenAPI', 'Vitest'],
    githubUrl: 'https://github.com/kshitij7320/Backend-Assessment',
    architectureNote:
      'Eliminated dual-write race conditions by coupling submission inserts with a PostgreSQL Transactional Outbox. Workers claim leases via FOR UPDATE SKIP LOCKED and present monotonic fencing tokens when writing verdicts, guaranteeing exactly-once standings updates even if a container hangs.',
    codeSnippet: {
      label: 'Worker Lease Claim + Hardened Docker Sandbox Invocation',
      language: 'sql / bash',
      code: `-- Atomic lock-free job lease with monotonic fencing token
UPDATE judge_outbox
SET status = 'RUNNING',
    fencing_token = fencing_token + 1,
    lease_expires_at = NOW() + INTERVAL '30 seconds'
WHERE id = (
  SELECT id FROM judge_outbox
  WHERE status = 'PENDING' OR (status = 'RUNNING' AND lease_expires_at < NOW())
  ORDER BY created_at ASC
  FOR UPDATE SKIP LOCKED LIMIT 1
)
RETURNING id, submission_id, fencing_token;

# Ephemeral zero-trust container execution
docker run --rm --network none --read-only \\
  --cpus="0.5" --memory="128m" --pids-limit=64 \\
  --user 65534:65534 judge-runner:latest`,
    },
  },
  {
    id: 'stockpulse',
    title: 'StockPulse — Offline-First Inventory & GST Billing Engine',
    period: 'Oct 2026',
    category: 'Systems & Backend',
    badge: 'WAL Durability • FinTech',
    summary:
      'Production-grade, offline-first inventory, purchase-order, and statutory Indian GST billing system engineered in ES2024 Node.js and Express.js for SMEs and warehouses.',
    highlights: [
      '100% offline durability guaranteed via Write-Ahead Logging (WAL), deterministic crash recovery, and automated snapshot rotation.',
      'Multi-lot batch inventory valuation implementing FIFO and LIFO accounting with real-time COGS tracking.',
      'Statutory CGST/SGST vs IGST calculation across all GST slabs with sequential invoicing, credit notes, FSM procurement, and CSV CLI.',
    ],
    metrics: ['100% WAL Durability', 'FIFO / LIFO COGS', 'Statutory GST Slabs'],
    tags: ['Node.js (ES2024)', 'Express.js', 'WAL Persistence', 'Vanilla JS', 'FSM', 'CSV CLI'],
    githubUrl: 'https://github.com/kshitij7320/Business_Demo_App',
    architectureNote:
      'Designed for warehouses with intermittent internet: every stock mutation and GST invoice is fsync-appended to an append-only Write-Ahead Log before mutating in-memory state, enabling deterministic replay on crash recovery with periodic compacted snapshots.',
    codeSnippet: {
      label: 'Append-Only WAL Commit & Statutory GST Split Engine',
      language: 'javascript',
      code: `async function commitWalMutation(opType, payload) {
  const entry = JSON.stringify({ seq: ++walSeq, ts: Date.now(), opType, payload }) + '\\n';
  await walFileHandle.write(entry);
  await walFileHandle.datasync(); // Guarantees disk durability before ACK
  return applyStateTransition(opType, payload);
}

// Intra-state (CGST + SGST) vs Inter-state (IGST) slab split
const isIntraState = sellerStateCode === buyerStateCode;
const tax = isIntraState
  ? { cgst: (taxable * slab) / 200, sgst: (taxable * slab) / 200, igst: 0 }
  : { cgst: 0, sgst: 0, igst: (taxable * slab) / 100 };`,
    },
  },
  {
    id: 'ai-battle',
    title: 'AI-Battle — Multi-LLM Comparison & Judge Platform',
    period: 'Jul 2026',
    category: 'GenAI & LLMs',
    badge: 'LangGraph • Multi-LLM Judge',
    summary:
      'Full-stack GenAI evaluation platform that dispatches a single prompt across Google Gemini, Mistral, and Cohere in parallel and evaluates responses side-by-side via an automated AI judge workflow.',
    highlights: [
      'TypeScript + Express.js backend orchestrating multi-model evaluation graphs with LangChain and LangGraph.',
      'Secured with Zod schema validation, JWT authentication, bcrypt password hashing, and MongoDB (Mongoose) chat session persistence.',
      'React.js + Tailwind CSS frontend rendering side-by-side Markdown outputs with highlight.js syntax highlighting.',
    ],
    metrics: ['Gemini + Mistral + Cohere', 'LangGraph Judge', '1-Month Full Build'],
    tags: ['TypeScript', 'LangChain', 'LangGraph', 'Express.js', 'MongoDB', 'React.js', 'Tailwind CSS', 'Zod'],
    githubUrl: 'https://github.com/kshitij7320/AI-Battle',
    architectureNote:
      'Orchestrated a parallel fan-out / fan-in DAG in LangGraph so Gemini, Mistral, and Cohere generate candidate answers simultaneously, followed by a structured Judge node scoring accuracy, clarity, and code correctness.',
    codeSnippet: {
      label: 'LangGraph Parallel Multi-Model Fan-Out & Judge Graph',
      language: 'typescript',
      code: `const battleGraph = new StateGraph(BattleAnnotation)
  .addNode('dispatchModels', async (state) => {
    const [gemini, mistral, cohere] = await Promise.all([
      geminiModel.invoke(state.prompt),
      mistralModel.invoke(state.prompt),
      cohereModel.invoke(state.prompt),
    ]);
    return { candidates: { gemini, mistral, cohere } };
  })
  .addNode('evaluateJudge', async (state) => judgeChain.invoke(state))
  .addEdge(START, 'dispatchModels')
  .addEdge('dispatchModels', 'evaluateJudge')
  .addEdge('evaluateJudge', END)
  .compile();`,
    },
  },
  {
    id: 'perplexity-clone-2',
    title: 'Perplexity Clone 2.0 — Live Web AI Answer Engine',
    period: 'Jun – Jul 2026',
    category: 'GenAI & LLMs',
    badge: 'Tavily Search • Socket.io',
    summary:
      'Conversational AI search engine combining live web retrieval (Tavily API) with Gemini and Mistral LLMs via LangChain, streaming real-time grounded answers over Socket.io WebSockets.',
    highlights: [
      'Real-time WebSocket answer streaming with persistent multi-turn conversation history in MongoDB (Mongoose).',
      'Node.js + Express.js backend featuring Nodemailer email verification, JWT HTTP-only cookie auth, bcrypt, and Zod + express-validator.',
      'React.js, Redux Toolkit, React Router, and Tailwind CSS UI with rich cited Markdown rendering.',
    ],
    metrics: ['Live Tavily RAG', 'Socket.io Streaming', 'HTTP-Only JWT Auth'],
    tags: ['React.js', 'Redux Toolkit', 'Node.js', 'Socket.io', 'LangChain', 'Tavily API', 'Gemini & Mistral'],
    githubUrl: 'https://github.com/kshitij7320',
    architectureNote:
      'Combined Tavily live web search retrieval with Socket.io token streaming so users see verified source citations immediately while grounded Markdown tokens stream incrementally with sub-200ms time-to-first-token.',
    codeSnippet: {
      label: 'Tavily Grounded Context + Socket.io Token Stream',
      language: 'javascript',
      code: `socket.on('query:ask', async ({ threadId, query }) => {
  const sources = await tavilyClient.search(query, { maxResults: 5 });
  socket.emit('query:sources', { threadId, sources });

  const stream = await groundedAnswerChain.stream({ query, sources });
  for await (const chunk of stream) {
    socket.emit('query:token', { threadId, delta: chunk.content });
  }
  socket.emit('query:complete', { threadId });
});`,
    },
  },
  {
    id: 'finance-iq',
    title: 'FinanceIQ — TypeScript Financial Analytics Dashboard',
    period: 'Apr 2026',
    category: 'Frontend & UI',
    badge: 'Live App • Zustand & RBAC',
    summary:
      'Interactive personal finance analytics dashboard built with React, TypeScript, Zustand, Recharts, and Tailwind CSS v4 featuring role-based access control and instant CSV export.',
    highlights: [
      'KPI metric cards, 6-month balance trend area charts, category donut breakdowns, and income-vs-expense bar charts.',
      'Sortable & filterable transaction tables with Admin vs Viewer RBAC permissions and dark-mode support.',
      'Client-side localStorage state persistence paired with one-click CSV ledger export.',
    ],
    metrics: ['Live Production App', 'Admin / Viewer RBAC', '1-Click CSV Export'],
    tags: ['React.js', 'TypeScript', 'Zustand', 'Recharts', 'Tailwind CSS v4', 'RBAC'],
    liveUrl: 'https://finance-frontend-demo-pro.netlify.app/',
    githubUrl: 'https://github.com/kshitij7320',
    architectureNote:
      'Built a deterministic Zustand persisted store with memoized selector slices for KPI aggregations, RBAC action guards (Admin mutation rights vs Viewer read-only analytics), and RFC-4180 CSV serialization.',
    codeSnippet: {
      label: 'Typed Zustand Store + RBAC Guard & CSV Serializer',
      language: 'typescript',
      code: `export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      role: 'admin',
      transactions: INITIAL_LEDGER,
      deleteTransaction: (id) => {
        if (get().role !== 'admin') return; // RBAC enforcement
        set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) }));
      },
    }),
    { name: 'finance-iq-ledger-v1' }
  )
);`,
    },
  },
  {
    id: 'macos-portfolio',
    title: 'MacOS Desktop Portfolio & AI Resume Analyser',
    period: 'May 2026',
    category: 'Frontend & UI',
    badge: 'Desktop Web OS • Client ML',
    summary:
      'Interactive MacOS-inspired web desktop built with 6 modular React + Vite components supporting 5 concurrent draggable windows, alongside a browser-native Transformer.js AI Resume Analyser.',
    highlights: [
      'Engineered window-focus management, dock navigation, and app switching across 5 concurrent windows with +24% faster Vite rendering.',
      'Refactored content into a typed JSON-driven schema architecture, cutting future section customization time by 28%.',
      'Also built an AI Resume Analyser using React.js, SCSS, and Transformer.js for instant client-side resume scoring feedback.',
    ],
    metrics: ['-28% Customization Time', '+24% Render Speed', '5 Concurrent Windows'],
    tags: ['React.js', 'Vite', 'Transformer.js', 'JSON Schema CMS', 'SCSS', 'Code Splitting'],
    githubUrl: 'https://github.com/kshitij7320',
    architectureNote:
      'Decoupled window manager z-index focus orchestration from JSON-driven app schemas (-28% content customization time), and leveraged lazy code-splitting + Transformer.js WASM pipelines for zero-server resume evaluation.',
    codeSnippet: {
      label: 'Window Z-Index Focus Stack & Lazy App Loader',
      language: 'javascript',
      code: `const focusWindow = useCallback((appId) => {
  setWindows((prev) => {
    const maxZ = Math.max(10, ...prev.map((w) => w.zIndex));
    return prev.map((w) =>
      w.id === appId ? { ...w, isOpen: true, isMinimized: false, zIndex: maxZ + 1 } : w
    );
  });
}, []);`,
    },
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'freelancer-sde',
    role: 'Freelance Full Stack Developer (SDE)',
    company: 'Freelancer / Self-Employed',
    tabLabel: 'Freelance SDE',
    period: 'Jun 2026 – Present',
    status: 'current',
    highlights: [
      'Partnering with multiple organizations across the full SDLC to architect, test, containerize, and deploy production React + TypeScript SPAs and Node.js / Express.js / NestJS backends.',
      'Designed normalized PostgreSQL 16 relational schemas and MongoDB (Mongoose) models with compound indexing, query plan tuning, RBAC, Zod validation, and Redis (ioredis) caching.',
      'Integrated GenAI & real-time streaming workflows — multi-model comparison, live web search, and RAG document Q&A — via LangChain, LangGraph, Pinecone, Tavily, Gemini, Mistral, Cohere, and Socket.io.',
      'Delivered multi-tenant NestJS + hardened Docker sandbox coding contest judge, offline-first WAL inventory & GST billing platform, and multi-LLM evaluation systems tested with Vitest & Supertest.',
    ],
    metrics: ['Full-SDLC Delivery', 'NestJS & MERN Systems', 'LangGraph & RAG', 'Docker & Vitest'],
    tags: ['TypeScript', 'React.js', 'NestJS', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'LangChain'],
  },
  {
    id: 'coding-club',
    role: 'Software Development Engineer Intern',
    company: 'Coding Club India (Remote)',
    tabLabel: 'Coding Club India',
    period: 'Jan 2026 – Sep 2026',
    status: 'completed',
    highlights: [
      'Engineered full-stack features alongside a six-member team using React.js, Redux Toolkit, and Express.js middleware, shipping 5 production-ready service modules and lowering average API latency by 18% through query optimization.',
      'Resolved 15+ frontend and backend production defects over 2 sprint cycles by debugging React component state and Node.js request handlers, reducing issue turnaround time by 22%.',
      'Streamlined RESTful API reliability by refactoring 5 endpoints with improved input validation and centralized error-handling middleware, decreasing production error rates by 12%.',
      'Established sprint planning, peer code review, and pull-request standards spanning 8 PRs per release cycle using GitHub workflows, raising release consistency by 15% and shrinking merge conflicts.',
    ],
    metrics: ['5 Shipped Modules', '-18% API Latency', '-12% Error Rate', '-22% Turnaround Time'],
    tags: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'GitHub Workflows'],
  },
];

export const EDUCATION_INFO: EducationItem = {
  degree: 'Bachelor of Technology (B.Tech) in Electronics & Communication Engineering',
  institution: 'G L Bajaj Institute of Technology & Management',
  location: 'Greater Noida, India',
  period: 'Aug 2021 – Jun 2025',
  mode: 'Full Time',
};

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'fullstack-ai',
    title: 'Fullstack AI Development',
    issuer: 'Sheryians Coding School',
    date: 'Jun 2026',
  },
  {
    id: 'reactjs-udemy',
    title: 'ReactJS – The Complete ReactJS Course for Beginners',
    issuer: 'Udemy',
    date: 'Sep 2025',
    credentialUrl:
      'https://udemy-certificate.s3.amazonaws.com/pdf/UC-f81128b1-bb44-49a7-b01c-e481b654e2d8.pdf',
  },
  {
    id: 'ai-for-sql',
    title: 'AI for SQL – AI-Assisted Database Design and SQL Optimization',
    issuer: 'Database Engineering Certification',
    date: '2026',
  },
  {
    id: 'js-udemy',
    title: 'Amazing JavaScript For Beginners With Examples',
    issuer: 'Udemy',
    date: 'Verified',
  },
  {
    id: 'linux-udemy',
    title: 'Linux Command Line Terminal Basic For Beginners',
    issuer: 'Udemy',
    date: 'Verified',
  },
];

export const TERMINAL_SUGGESTIONS = [
  'whoami',
  'cat skills.json',
  'projects',
  'certs',
  'run-healthcheck',
  'view-contact',
  'resume',
  'clear',
  'help',
];
