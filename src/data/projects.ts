export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  ticketTitle: string;
  category: string;
  year: string;
  stack: string[];
  summary: string;
  problem: string;
  highlights: string[];
  githubUrl: string;
  accentGradient: string;
  previewType: 'telemetry' | 'platform' | 'ml' | 'game';
  ticketRows: [string, string, string];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tenantdb-profiler',
    index: '01',
    title: 'TenantDB Profiler',
    ticketTitle: 'TENANTDB',
    category: 'Database Engineering / Observability',
    year: '2026',
    stack: ['Go', 'PostgreSQL', 'pg_stat_statements', 'React', 'TypeScript', 'Python', 'Docker'],
    summary:
      '— a multi-tenant PostgreSQL observability platform that attributes database workloads per tenant and flags noisy-neighbour degradation.',
    problem:
      'In shared multi-tenant PostgreSQL databases, it is difficult to pinpoint which tenant is responsible for latency spikes, high block I/O, or resource contention.',
    highlights: [
      'Attributes database workload per tenant, including unattributed activity, by correlating application tenant context with query execution.',
      'Surfaces expensive tenant workloads by analysing query frequency, latency, block I/O, and resource consumption from pg_stat_statements.',
      'Implements noisy-neighbour detection with automated alerts, flagging abnormal tenants and potential cross-tenant degradation.',
      'Includes a concurrent multi-tenant workload simulator and benchmarking framework to evaluate attribution accuracy, throughput, and overhead.',
    ],
    githubUrl: 'https://github.com/Shashvt',
    accentGradient: 'from-[#1a0a10] via-[#3c0f1b] to-[#12070b]',
    previewType: 'telemetry',
    ticketRows: ['TENANTDB PROFILER', 'DB OBSERVABILITY', '2026'],
  },
  {
    id: 'collaborative-study-platform',
    index: '02',
    title: 'Collaborative Study Platform',
    ticketTitle: 'STUDY HUB',
    category: 'Full-Stack Web Development',
    year: '2025',
    stack: ['Go', 'Gin', 'GORM', 'React 18', 'TypeScript', 'PostgreSQL', 'AWS S3', 'Docker'],
    summary:
      '— a three-tier academic resource platform for notes, textbooks, past papers, and virtual classrooms with direct S3 uploads.',
    problem:
      'Students and teachers needed a structured platform for sharing study material without routing large file uploads through the application server or storing duplicate files.',
    highlights: [
      'Built a three-tier architecture using React (Vercel), a Go API (Render), Neon PostgreSQL, and AWS S3.',
      'Kept file transfers off the API server by issuing 15-minute presigned PUT URLs for direct browser-to-S3 uploads to a private bucket.',
      'Implemented SHA-256 deduplication with reference counting, plus extension, size, and file-signature validation.',
      'Added Student/Teacher permission checks with Bcrypt password hashing and custom Gin authentication middleware.',
      'Containerized the stack with Docker Compose: PostgreSQL health check, persistent volume, multi-stage Go build, and Nginx-served React app.',
    ],
    githubUrl: 'https://github.com/Shashvt/Collaborative-Study-Platform-Original',
    accentGradient: 'from-[#0d121a] via-[#1c2233] to-[#0a0d14]',
    previewType: 'platform',
    ticketRows: ['STUDY PLATFORM', 'FULL-STACK', '2025'],
  },
  {
    id: 'credit-card-fraud-detection',
    index: '03',
    title: 'Credit Card Fraud Detection',
    ticketTitle: 'FRAUD ML',
    category: 'Machine Learning / Data Science',
    year: '2025',
    stack: ['Python', 'Machine Learning', 'Data Preprocessing', 'Classification'],
    summary:
      '— a supervised classification workflow exploring preprocessing, class imbalance handling, and fraud detection evaluation.',
    problem:
      'Fraudulent transactions represent a tiny fraction of total card activity, requiring careful preprocessing and imbalance-aware model evaluation.',
    highlights: [
      'Explores dataset preprocessing and feature preparation for binary fraud classification.',
      'Addresses class imbalance to prevent models from defaulting to the majority non-fraud class.',
      'Compares classification approaches and evaluates outcomes using appropriate metrics rather than raw accuracy alone.',
    ],
    githubUrl: 'https://github.com/Shashvt',
    accentGradient: 'from-[#141016] via-[#2b1422] to-[#0e0b10]',
    previewType: 'ml',
    ticketRows: ['FRAUD DETECTION', 'ML / DATA SCIENCE', '2025'],
  },
  {
    id: 'flappy-bird',
    index: '04',
    title: 'Flappy Bird',
    ticketTitle: 'FLAPPY',
    category: 'Interactive Application Development',
    year: '2024',
    stack: ['Game Loop', 'Collision Detection', 'State Management'],
    summary:
      '— an interactive arcade recreation focused on responsive input handling, physics timing, and collision logic.',
    problem:
      'Building a smooth arcade loop requires predictable frame timing, accurate bounding-box collision checks, and clean state resets.',
    highlights: [
      'Implements core gravity, jump impulse, and obstacle scrolling mechanics.',
      'Handles real-time collision detection and score progression across gameplay states.',
      'Provides immediate restart flow and clean separation between game state and rendering.',
    ],
    githubUrl: 'https://github.com/Shashvt',
    accentGradient: 'from-[#0e1a16] via-[#1a3329] to-[#09120f]',
    previewType: 'game',
    ticketRows: ['FLAPPY BIRD', 'INTERACTIVE APP', '2024'],
  },
];
