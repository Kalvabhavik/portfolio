import type {
  Achievement,
  Certification,
  CraftItem,
  ExperienceItem,
  ProfileConfig,
  Project,
  PromptPillar,
  SectionMeta,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE_CONFIG: ProfileConfig = {
  monogram: "KB",
  fullName: "Kalva Bhavik",
  headline: "I build intelligent systems and software that solve real problems.",
  subheadline:
    "AI Engineer and Software Developer at IIIT Dharwad. Exploring the intersection of intelligent systems, modern software engineering, and scalable infrastructure.",
  heroCallout: "ICPC Regionalist 2026 · CGPA 9.4/10 · First-Principles AI",
  email: "kbhavik7890@gmail.com",
  location: "IIIT Dharwad · Hyderabad, India",
  githubHandle: "Kalvabhavik",
  githubUrl: "https://github.com/Kalvabhavik",
  linkedinUrl: "https://www.linkedin.com/in/kalva-bhavik-71874938a",
  availableFor: [
    "AI & LLM Systems Engineering",
    "Agentic & RAG Architecture",
    "Full-Stack & FastAPI Backends",
    "Flutter Cross-Platform Apps",
  ],
  aboutHeadline:
    "Engineering LLMs from raw tensors, zero-leakage RAG platforms, and cross-platform software.",
  aboutBio:
    "Computer Science undergraduate at IIIT Dharwad (B.Tech CSE 2025–2029, CGPA 9.4/10) pursuing a Minor in Data Science & Artificial Intelligence at Daksh Gurukul, IIT Guwahati. My work spans from-scratch PyTorch Transformers, permission-enforced multi-store RAG with OpenFGA and MCP, and 9-rule biometric computer vision pipelines to cross-platform Flutter products and competitive programming as an ICPC Regionalist 2026.",
  stats: [
    {
      value: "9.4/10",
      label: "CGPA · B.Tech CSE",
      sublabel: "IIIT Dharwad (2025–2029)",
    },
    {
      value: "ICPC '26",
      label: "Regionalist",
      sublabel: "Algorithmic Problem Solving",
    },
    {
      value: "DS & AI",
      label: "IIT Guwahati Minor",
      sublabel: "Daksh Gurukul",
    },
    {
      value: "12+",
      label: "Shipped Systems",
      sublabel: "AI, CV, Infra & Flutter",
    },
  ],
};

export const SECTIONS: SectionMeta[] = [
  {
    id: "hero",
    index: "01",
    label: "Hero",
    shortLabel: "Intro",
    timestamp: "00:00",
  },
  {
    id: "about",
    index: "02",
    label: "About & Expertise",
    shortLabel: "About",
    timestamp: "00:18",
  },
  {
    id: "craft",
    index: "03",
    label: "Core Craft",
    shortLabel: "Craft",
    timestamp: "00:36",
  },
  {
    id: "ai",
    index: "04",
    label: "AI & Systems Architecture",
    shortLabel: "AI",
    timestamp: "00:54",
  },
  {
    id: "work",
    index: "05",
    label: "Selected Work",
    shortLabel: "Work",
    timestamp: "01:12",
  },
  {
    id: "path",
    index: "06",
    label: "Path & Credentials",
    shortLabel: "Path",
    timestamp: "01:36",
  },
  {
    id: "contact",
    index: "07",
    label: "Contact",
    shortLabel: "Contact",
    timestamp: "02:00",
  },
];

export const CRAFTS: CraftItem[] = [
  {
    id: "ai-ml-systems",
    title: "AI & ML Systems",
    description:
      "Designing permission-aware hybrid/graph RAG pipelines, building causal decoder Transformers from raw PyTorch tensors, adapting models via LoRA/PEFT/DPO/KL distillation, and orchestrating stateful LangGraph agents and biometric CV pipelines.",
    accentColor: "violet",
    iconKey: "ai",
    tags: [
      "PyTorch",
      "Transformers",
      "OpenFGA RAG",
      "LangGraph",
      "LoRA / DPO",
      "ArcFace CV",
    ],
  },
  {
    id: "flutter-app-engineering",
    title: "Flutter & Application Engineering",
    description:
      "Shipping production-structured cross-platform applications with Flutter (Riverpod, BLoC, camera & gyroscope telemetry), Next.js 15/16 App Router, React 19, TypeScript, FastAPI, Supabase, and Firebase Cloud Firestore.",
    accentColor: "lime",
    iconKey: "mobile",
    tags: [
      "Flutter / Dart",
      "Next.js 15",
      "React 19",
      "FastAPI",
      "Supabase",
      "Firestore",
    ],
  },
  {
    id: "languages-systems-infra",
    title: "Languages, Systems & Infrastructure",
    description:
      "Engineering resilient multi-service architectures with 15-container Docker Compose topologies, PostgreSQL + PgBouncer transaction pooling, Redis Streams/DLQ workers, Qdrant, Neo4j, Nginx SSE proxies, and competitive C++ algorithms.",
    accentColor: "pink",
    iconKey: "code",
    tags: [
      "Python",
      "C++",
      "Docker Compose",
      "PostgreSQL",
      "Redis Streams",
      "Qdrant & Neo4j",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI / ML",
    items: [
      "PyTorch",
      "Transformers",
      "NLP",
      "LLMs",
      "LoRA",
      "PEFT",
      "DPO",
      "Knowledge Distillation",
      "RAG",
      "LangGraph",
      "LangChain",
      "Hugging Face",
      "Computer Vision",
      "OpenCV YuNet",
      "ONNX ArcFace",
      "Qdrant Hybrid",
      "Neo4j GraphRAG",
    ],
  },
  {
    id: "languages",
    category: "Languages",
    items: ["Python", "C++", "Dart", "TypeScript", "JavaScript", "SQL", "Cypher"],
  },
  {
    id: "application-engineering",
    category: "Application Engineering",
    items: [
      "Flutter",
      "FastAPI",
      "Next.js",
      "React",
      "Node.js",
      "REST APIs",
      "Supabase",
      "MongoDB",
      "Firebase Firestore",
      "Flask",
    ],
  },
  {
    id: "infrastructure-systems",
    category: "Infrastructure & Systems",
    items: [
      "Docker",
      "Linux",
      "Git",
      "PostgreSQL",
      "PgBouncer",
      "Redis Streams & DLQ",
      "OpenFGA (Zanzibar)",
      "Nginx SSE",
      "MinIO S3",
      "OpenTelemetry / Langfuse",
    ],
  },
];

export const PROMPT_PILLARS: PromptPillar[] = [
  {
    id: "permission-aware-rag",
    title: "Permission-Aware RAG",
    description:
      "Deterministic OpenFGA Policy Enforcement Points inject allowed_doc_ids pre-retrieval across Qdrant and Neo4j, preventing prompt-injection data leaks and driving zero-leakage TTL access approvals.",
    accentColor: "violet",
    iconKey: "security",
    tags: ["OpenFGA ReBAC", "Qdrant RRF", "Neo4j GraphRAG", "CRAG"],
  },
  {
    id: "first-principles-transformers",
    title: "First-Principles Transformers",
    description:
      "Decoder-only GPT implementations from scratch in PyTorch: causal lower-triangular attention masks, 1/sqrt(d_k) scaling, Pre-LayerNorm residual blocks, GPT-2 BPE tokenization, and AdamW optimization.",
    accentColor: "cyan",
    iconKey: "precision",
    tags: ["13.7M Params", "Causal Attention", "Pre-LayerNorm", "PyTorch"],
  },
  {
    id: "fine-tuning-dpo",
    title: "Fine-Tuning & DPO",
    description:
      "End-to-end post-training adaptation pipeline combining rank-decomposed LoRA (PEFT), Direct Preference Optimization (TRL DPO), and KL-divergence soft-label distillation into FastAPI containers.",
    accentColor: "lime",
    iconKey: "speed",
    tags: ["LoRA / PEFT", "TRL DPO", "KL Distillation", "FastAPI"],
  },
  {
    id: "agentic-orchestration",
    title: "Agentic Orchestration",
    description:
      "LangGraph StateGraph workflows with structured-output query routing, domain specialist nodes, citation verification, self-evaluation retry loops, human-in-the-loop escalation, and SqliteSaver memory.",
    accentColor: "pink",
    iconKey: "agents",
    tags: ["LangGraph", "SqliteSaver", "Structured Routing", "HITL"],
  },
  {
    id: "biometric-cv",
    title: "Biometric CV",
    description:
      "Server-authoritative 9-rule computer vision pipeline combining YuNet face detection, ArcFace 512-d embeddings, Fernet-encrypted templates, gyroscope sweep telemetry, IPD geometry, and dHash anti-spoofing.",
    accentColor: "green",
    iconKey: "research",
    tags: ["YuNet", "ArcFace 512-d", "Fernet AES", "dHash"],
  },
  {
    id: "mcp-tooling",
    title: "MCP & Tooling",
    description:
      "Native Model Context Protocol servers (Streamable HTTP 2025-03-26 and zero-dependency stdlib stdio bridges) exposing PEP-enforced retrieval tools alongside modular DAG pipeline registries.",
    accentColor: "slate",
    iconKey: "deployment",
    tags: ["MCP 2025-03-26", "stdio Bridge", "FinForge DAG", "Observability"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "teamvault",
    slug: "teamvault",
    indexLabel: "01",
    title: "TeamVault",
    subtitle: "Zero-Leakage Permission-Aware Knowledge & RAG Platform",
    tagline:
      "15-service enterprise RAG architecture enforcing Zanzibar ReBAC (OpenFGA) deterministically before Qdrant hybrid search, Neo4j GraphRAG, or MCP tool execution.",
    category: "AI & LLM",
    tags: [
      "OpenFGA",
      "Qdrant Hybrid",
      "Neo4j GraphRAG",
      "FastAPI",
      "Next.js 15",
      "MCP 2025-03-26",
    ],
    status: "Complete",
    featuredInCarousel: true,
    accentColor: "#6324f2",
    problem:
      "Organizational AI assistants fail in two opposing ways: siloed team drives trap institutional knowledge, while shared vector indices leak restricted documents through semantic retrieval or prompt injection.",
    solution:
      "Built a 15-service knowledge platform where a code-level OpenFGA Policy Enforcement Point (PEP) resolves allowed_doc_ids prior to vector/graph queries, paired with an interactive SSE workflow to request time-bounded access and auto re-run the blocked prompt upon approval.",
    implementation:
      "FastAPI (4 Uvicorn workers) sits behind an Nginx 1.27 unbuffered SSE proxy and Next.js 15 App Router UI. Ingestion uses a Transactional Outbox and Redis Streams with exponential backoff and Dead-Letter Queue (DLQ) isolation, indexing PyMuPDF chunks into Qdrant v1.12.5 (1536-d dense + bm25_sparse RRF) and entities into Neo4j 5.26 APOC. PostgreSQL 16 runs behind PgBouncer (500->40 pooling), with MinIO S3 storage, Langfuse/OpenTelemetry tracing, and a native MCP server (Streamable HTTP 2025-03-26 + stdlib stdio bridge) exposing 7 PEP-enforced tools.",
    highlights: [
      "Pre-retrieval doc_id IN allowed_doc_ids enforcement across Qdrant and Neo4j across public, private-discoverable, and private-hidden scopes.",
      "Zero-leakage Ask -> Request Access -> Approve (permanent or 24h/7d TTL) -> Auto Re-Run flow over unbuffered SSE.",
      "Hybrid Qdrant RRF + Neo4j RELATES_TO GraphRAG + Cross-Encoder reranking + Corrective RAG (CRAG) grading with inline [1] citation drawer.",
      "Native MCP 2025-03-26 Streamable HTTP endpoint + zero-dependency stdlib stdio bridge with 7 PEP-enforced tools.",
      "Cross-team Innovation Feed with Copy-on-Adopt ('Save to Vector DB') and Soft Stone / Midnight Dark / Warm Paper UI themes.",
    ],
    caveats: [
      "Automated test suites (15 API, 5 worker, 21 Phase-6 security/RAGAS, 3 web) ran against in-memory protocol fakes (FakePostgresStore, FakeOpenFGAStore, FakeQdrantStore, FakeNeo4jStore) because Docker was unavailable on the dev host.",
      "Live 15-container Docker Compose verification (verify_infra.py --require-live) is pending before production rollout.",
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "OpenFGA 1.8.4",
      "Qdrant v1.12.5",
      "Neo4j 5.26",
      "PostgreSQL 16 + PgBouncer",
      "Redis 7 Streams/DLQ",
      "MinIO S3",
      "LiteLLM (Groq)",
      "Nginx 1.27",
      "MCP 2025-03-26",
      "Docker Compose",
    ],
    architecture: {
      summary:
        "Deterministic Zanzibar ReBAC Policy Enforcement Point gating hybrid Qdrant RRF, Neo4j GraphRAG, and MCP tools over unbuffered SSE.",
      dataFlow: [
        "Next.js 15 UI / MCP Client sends query via Nginx 1.27 unbuffered SSE proxy.",
        "FastAPI PEP resolves user tuple permissions via OpenFGA 1.8.4 (15s Redis cache).",
        "Filtered doc_id list constrains Qdrant dense+BM25 RRF and Neo4j APOC GraphRAG.",
        "CRAG grader & LiteLLM synthesize cited response; discoverable locked docs trigger TTL access request & SSE auto re-run.",
      ],
      nodes: [
        {
          id: "client",
          label: "Next.js 15 App",
          role: "SSE Chat, Innovation Feed, Approvals Inbox",
          layer: "client",
          tech: "React 19 · TypeScript · Tailwind",
        },
        {
          id: "nginx",
          label: "Nginx 1.27 Proxy",
          role: "Unbuffered SSE Streaming & Routing",
          layer: "gateway",
          tech: "proxy_buffering off",
        },
        {
          id: "fastapi",
          label: "FastAPI + OpenFGA PEP",
          role: "4-Worker Core API & Deterministic AuthZ",
          layer: "security",
          tech: "Python 3.12 · OpenFGA 1.8.4",
        },
        {
          id: "retrieval",
          label: "Qdrant + Neo4j",
          role: "Pre-filtered Hybrid RRF & GraphRAG",
          layer: "ai",
          tech: "Qdrant v1.12.5 · Neo4j 5.26",
        },
        {
          id: "infra",
          label: "PG + Redis Streams",
          role: "Outbox Ingestion, DLQ, 15s PEP Cache",
          layer: "data",
          tech: "PgBouncer · MinIO S3",
        },
        {
          id: "mcp",
          label: "MCP Server (2025-03-26)",
          role: "Streamable HTTP & stdlib stdio Bridge",
          layer: "compute",
          tech: "7 PEP-Enforced Tools",
        },
      ],
      edges: [
        { from: "client", to: "nginx", label: "HTTPS / SSE" },
        { from: "nginx", to: "fastapi", label: "Unbuffered Proxy" },
        { from: "fastapi", to: "retrieval", label: "doc_id IN allowed" },
        { from: "fastapi", to: "infra", label: "Outbox / Cache" },
        { from: "mcp", to: "fastapi", label: "PEP Guarded" },
      ],
    },
    decisions: [
      {
        title: "Code-Level Pre-Retrieval PEP over Post-Retrieval Filtering",
        choice: "Enforce OpenFGA tuple expansion before Qdrant/Neo4j queries.",
        rationale:
          "Filtering chunks after LLM context assembly risks prompt injection leakage and wastes retrieval slots on forbidden records.",
        tradeoff:
          "Requires maintaining a 15-second Redis PEP cache to keep OpenFGA tuple checks sub-millisecond on high-frequency queries.",
      },
      {
        title: "Transactional Outbox + Redis Streams DLQ",
        choice: "Stage document ingestion events in PostgreSQL before worker dispatch.",
        rationale:
          "Prevents split-brain states between Postgres metadata, MinIO blobs, Qdrant vectors, and Neo4j graph nodes on transient failures.",
        tradeoff:
          "Adds asynchronous worker complexity and operational monitoring over direct synchronous uploads.",
      },
    ],
    results: [
      {
        metric: "15",
        label: "Containerized Services",
        detail: "Full Docker Compose topology + zero-Docker local_demo mode",
        verified: true,
      },
      {
        metric: "44",
        label: "Automated Unit & Security Tests",
        detail: "15 API + 5 worker + 21 Phase-6 security/RAGAS + 3 web (in-memory fakes)",
        verified: true,
      },
      {
        metric: "7 Tools",
        label: "MCP 2025-03-26 Surface",
        detail: "Streamable HTTP /mcp + stdlib stdio bridge gated by OpenFGA PEP",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/teamvault",
    screenshots: [
      {
        src: "/images/projects/teamvault-stone.png",
        alt: "TeamVault Soft Stone workspace dashboard and innovation feed",
        caption: "Soft Stone workspace — Innovation Feed & knowledge scopes",
      },
      {
        src: "/images/projects/teamvault-chat.png",
        alt: "TeamVault SSE streaming chat with inline citations",
        caption: "Unbuffered SSE streaming chat with [1] citation drawer",
      },
      {
        src: "/images/projects/teamvault-rerun.png",
        alt: "TeamVault approved access request triggering automatic query re-run",
        caption: "Zero-leakage access approval -> auto re-run answer",
      },
      {
        src: "/images/projects/teamvault-midnight.png",
        alt: "TeamVault Midnight Dark theme feed",
        caption: "Midnight Dark studio theme across workspaces",
      },
      {
        src: "/images/projects/teamvault-mcp.png",
        alt: "TeamVault MCP stdio bridge running PEP-enforced tools",
        caption: "Native MCP 2025-03-26 stdlib stdio bridge in action",
      },
    ],
  },
  {
    id: "attendrix",
    slug: "attendrix",
    indexLabel: "02",
    title: "Attendrix",
    subtitle: "Biometric Anti-Proxy Attendance System (9-Rule CV Pipeline)",
    tagline:
      "Hardware-free lecture-hall attendance verification using a continuous 180-degree front-camera sweep, YuNet + ArcFace 512-d embeddings, Fernet encryption, and dHash anti-spoofing.",
    category: "Systems & Security",
    tags: [
      "FastAPI",
      "OpenCV YuNet",
      "ArcFace 512-d",
      "Flutter",
      "React",
      "Fernet AES",
    ],
    status: "Complete",
    featuredInCarousel: true,
    accentColor: "#2ec5e8",
    problem:
      "Standard QR codes, GPS check-ins, and static selfies fail in university lecture halls because students share codes remotely or photograph classmates' faces without sitting in the room.",
    solution:
      "Engineered a continuous 180-degree front-camera sweep protocol in Flutter paired with a server-authoritative 9-rule FastAPI CV pipeline that verifies the student, adjacent classmates, room geometry toward the lecturer, and replay/duplicate fraud.",
    implementation:
      "Flutter captures camera keyframes synchronized with gyroscope rotation telemetry (sensors_plus) and streams status via WebSockets. The FastAPI backend detects faces with OpenCV YuNet, extracts 512-dimensional ONNX InsightFace ArcFace embeddings compared against Fernet (AES-128-CBC + HMAC-SHA256) encrypted PostgreSQL templates in Supabase, enforces lecturer inter-pupillary distance (IPD >= 30px) and dHash Hamming-distance duplicate detection, and purges raw frames immediately for VERIFIED/REJECTED sessions while retaining 7-day keyframe filmstrips for FLAGGED lecturer review.",
    highlights: [
      "Ordered 9-rule server pipeline: Auth/Window -> Idempotency -> Blur/Luminance -> Gyro >=150deg & >=12 frames -> ArcFace >=0.72 -> Neighbour Presence -> Lecturer IPD >=30px -> dHash Anti-Spoof -> Decision.",
      "Fernet-encrypted 512-d biometric face templates stored in Supabase PostgreSQL with ephemeral frame purging.",
      "Real-time React + TypeScript + Vite lecturer dashboard for live WebSocket attendance counts and 7-day FLAGGED filmstrip review.",
      "Optical feasibility & panorama benchmarks evaluated across 15 classroom distance configurations (3m to 24m).",
    ],
    caveats: [
      "Panorama benchmark recorded 0% false rejects, 20.0% auto-verified at <=3m, and 80.0% flagged for manual lecturer review at >=6m due to smartphone front-camera IPD <30px limits.",
      "Automated backend tests (13+ pytest suites) use a deterministic FakeFaceEngine; physical mobile camera hardware and live lecture-hall sweeping remain untested in headless dev environments.",
      "InsightFace ArcFace weights carry a non-commercial academic license.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "OpenCV (YuNet)",
      "ONNX Runtime (ArcFace 512-d)",
      "Cryptography (Fernet)",
      "Supabase PostgreSQL",
      "Flutter (camera, sensors_plus)",
      "React + TypeScript + Vite",
      "WebSockets",
    ],
    architecture: {
      summary:
        "Flutter gyro-synchronized sweep client feeding a deterministic 9-rule YuNet + ArcFace FastAPI verification pipeline and React lecturer console.",
      dataFlow: [
        "Student performs continuous >=150deg front-camera sweep while Flutter records keyframes + gyroscope azimuth.",
        "FastAPI executes Rules 1–4 (JWT/Window, Idempotency, Laplacian Blur/Luma, Monotonic Gyro >=12 frames).",
        "Rules 5–8 run YuNet + ArcFace 512-d cosine matching against Fernet-decrypted templates, neighbour check, lecturer IPD >=30px, and dHash replay check.",
        "Rule 9 commits VERIFIED/FLAGGED/REJECTED, purges raw frames, and pushes WebSocket updates to Lecturer Dashboard.",
      ],
      nodes: [
        {
          id: "mobile",
          label: "Flutter Sweep App",
          role: "Camera Keyframes & Gyroscope Telemetry",
          layer: "client",
          tech: "camera · sensors_plus · WS",
        },
        {
          id: "api",
          label: "FastAPI Verification API",
          role: "Ordered 9-Rule Pipeline & Frame Purge",
          layer: "compute",
          tech: "Python · WebSockets",
        },
        {
          id: "cv",
          label: "YuNet + ArcFace ONNX",
          role: "512-d Embeddings, IPD & dHash Spoof Guard",
          layer: "ai",
          tech: "OpenCV · InsightFace",
        },
        {
          id: "vault",
          label: "Supabase + Fernet Vault",
          role: "Encrypted Face Templates & Audit Logs",
          layer: "security",
          tech: "AES-128-CBC · PostgreSQL",
        },
        {
          id: "dashboard",
          label: "Lecturer Dashboard",
          role: "Live Counts & 7-Day FLAGGED Filmstrip Queue",
          layer: "gateway",
          tech: "React · TypeScript · Vite",
        },
      ],
      edges: [
        { from: "mobile", to: "api", label: "Sweep Frames + Gyro" },
        { from: "api", to: "cv", label: "Rules 3–8" },
        { from: "api", to: "vault", label: "Fernet Templates" },
        { from: "api", to: "dashboard", label: "WebSocket Live Feed" },
      ],
    },
    decisions: [
      {
        title: "Conservative Flagging over Permissive Auto-Approval at Range",
        choice: "Require lecturer IPD >= 30px and ArcFace cosine >= 0.72 for auto-verification.",
        rationale:
          "Guarantees 0% false rejects while routing low-resolution back-row sweeps (>=6m) into a 7-day lecturer review filmstrip instead of silently accepting spoofed frames.",
        tradeoff:
          "Increases manual lecturer review queue (80% flagged at >=6m in front-camera panorama tests).",
      },
      {
        title: "Fernet Encryption + Ephemeral Raw Frame Purging",
        choice: "Encrypt 512-d embeddings at rest and delete raw frames on VERIFIED/REJECTED.",
        rationale:
          "Minimizes biometric privacy exposure while preserving auditability for disputed FLAGGED attempts.",
      },
    ],
    results: [
      {
        metric: "0%",
        label: "False Reject Rate",
        detail: "Across 15 classroom distance benchmark configurations (3m–24m)",
        verified: true,
      },
      {
        metric: "20% / 80%",
        label: "Auto-Verified <=3m / Flagged >=6m",
        detail: "Measured front-camera panorama limits before IPD <30px threshold",
        verified: true,
      },
      {
        metric: "9 Rules",
        label: "Server-Authoritative Pipeline",
        detail: "13+ backend pytest tests (FakeFaceEngine) + Vite production build pass",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/SDTT-ATTENDANCE-SYSTEM-",
    screenshots: [
      {
        src: "/images/projects/attendrix-dashboard.png",
        alt: "Attendrix React lecturer live attendance dashboard",
        caption: "Lecturer Live Session Dashboard (React + TypeScript + Vite)",
      },
      {
        src: "/images/projects/attendrix-mobile.png",
        alt: "Attendrix Flutter mobile active sweep session screen",
        caption: "Flutter active session & guided 180-degree sweep view",
      },
      {
        src: "/images/projects/attendrix-verified.png",
        alt: "Attendrix mobile biometric verification success state",
        caption: "Verified attendance confirmation on mobile client",
      },
    ],
  },
  {
    id: "mini-gpt",
    slug: "mini-gpt",
    indexLabel: "03",
    title: "Mini-GPT",
    subtitle: "13.7M-Parameter Decoder-Only Transformer From Scratch",
    tagline:
      "First-principles PyTorch implementation of a GPT language model with causal multi-head attention, Pre-LayerNorm residual blocks, GPT-2 BPE tokenization, and AdamW training.",
    category: "AI & LLM",
    tags: ["PyTorch", "Transformers", "GPT-2 BPE", "Causal Attention", "AdamW"],
    status: "Complete",
    featuredInCarousel: true,
    accentColor: "#b6ff46",
    problem:
      "High-level libraries like Hugging Face AutoModel hide the tensor mechanics of autoregressive language modeling—causal masking, attention scaling, Pre-LayerNorm residual paths, and weight parameter budgets.",
    solution:
      "Implemented every Transformer building block explicitly in PyTorch (`Head`, `MultiHeadAttention`, `FeedForward`, `Block`, and `GPT`) without model wrapper abstractions.",
    implementation:
      "Built a 4-layer, 4-head decoder stack (`embedding_dim=128`, `head_size=32`, `block_size=64`, `dropout=0.1`) totaling exactly 13,716,049 trainable parameters due to the 50,257-token GPT-2 BPE vocabulary embedding and LM head tables. Uses registered lower-triangular causal masks, 1/sqrt(d_k) scaled dot-product attention, 4x expansion ReLU feed-forward layers (128->512->128), Pre-LayerNorm stabilization, AdamW (lr=3e-4, 3,000 iterations), and multinomial autoregressive sampling from the saved 52.6 MB `gpt_model.pth` checkpoint.",
    highlights: [
      "13,716,049 verified trainable parameters across token/position embeddings, 4 Transformer blocks, and LM head.",
      "Custom causal self-attention Head with registered `tril` mask buffer and 1/sqrt(d_k) variance normalization.",
      "Pre-LayerNorm residual architecture (`x + sa(ln1(x))`, `x + ffwd(ln2(x))`) with GPT-2 BPE tokenization.",
      "Standalone training loop (`train.py`) and autoregressive inference script (`generate.py`) loading `gpt_model.pth`.",
    ],
    caveats: [
      "Trained on an 11-line synthetic toy corpus (`input.txt`, `dataset.py` block_size=6, batch_size=4) as a first-principles deep learning architecture artifact rather than a general-purpose LLM.",
    ],
    stack: ["Python >=3.14", "PyTorch", "GPT2Tokenizer (50,257 BPE)", "uv"],
    architecture: {
      summary:
        "Pure PyTorch decoder-only Transformer stack built from raw nn.Linear, nn.Embedding, and causal masking primitives.",
      dataFlow: [
        "GPT-2 BPE Tokenizer maps raw text into token IDs (vocab_size = 50,257).",
        "Token + Positional Embeddings (128-d) enter 4 Pre-LayerNorm Transformer Blocks.",
        "4 Attention Heads (head_size = 32) apply tril causal masks and 1/sqrt(d_k) attention.",
        "Final LayerNorm + Linear LM Head projects logits for CrossEntropy loss or multinomial sampling.",
      ],
      nodes: [
        {
          id: "tokenizer",
          label: "GPT-2 BPE Tokenizer",
          role: "50,257 Subword Vocabulary",
          layer: "client",
          tech: "Hugging Face Tokenizer",
        },
        {
          id: "embed",
          label: "Token + Pos Embeddings",
          role: "128-dim Lookup Tables",
          layer: "ai",
          tech: "block_size = 64",
        },
        {
          id: "blocks",
          label: "4× Pre-LN Decoder Blocks",
          role: "4 Heads (d_k=32) + FFN (128→512→128)",
          layer: "compute",
          tech: "Causal tril + 1/√d_k",
        },
        {
          id: "lmhead",
          label: "LM Head & Sampler",
          role: "AdamW (3k iters) & Multinomial Gen",
          layer: "data",
          tech: "13,716,049 Params · 52.6 MB",
        },
      ],
      edges: [
        { from: "tokenizer", to: "embed", label: "Token IDs" },
        { from: "embed", to: "blocks", label: "B × T × 128" },
        { from: "blocks", to: "lmhead", label: "Logits (50,257)" },
      ],
    },
    decisions: [
      {
        title: "Pre-LayerNorm over Post-LayerNorm",
        choice: "Apply LayerNorm before attention and feed-forward sublayers.",
        rationale:
          "Keeps the residual stream unobstructed for cleaner gradient flow during 3,000-step AdamW optimization without warmup schedules.",
      },
      {
        title: "GPT-2 BPE Vocabulary at 128 Embedding Width",
        choice: "Use 50,257 subword tokens rather than character-level encoding.",
        rationale:
          "Demonstrates realistic subword tokenization mechanics while accounting for ~12.87M of the 13.72M parameter budget in embedding/LM-head matrices.",
      },
    ],
    results: [
      {
        metric: "13,716,049",
        label: "Trainable Parameters",
        detail: "Verified exact parameter count in PyTorch model definition",
        verified: true,
      },
      {
        metric: "4L · 4H · 128d",
        label: "Transformer Topology",
        detail: "Pre-LayerNorm decoder blocks with 64-token causal context window",
        verified: true,
      },
      {
        metric: "3,000 iters",
        label: "AdamW Training Checkpoint",
        detail: "Saved gpt_model.pth (~52.6 MB); toy 11-line corpus PoC",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/Mini-GPT",
    screenshots: [],
  },
  {
    id: "llm-adaptation-lab",
    slug: "llm-adaptation-lab",
    indexLabel: "04",
    title: "LLM Adaptation Lab",
    subtitle: "LoRA PEFT, TRL DPO & KL-Divergence Distillation Pipeline",
    tagline:
      "End-to-end post-training workflow adapting base foundation models via parameter-efficient LoRA, preference alignment with DPO, KL soft-label distillation, and Dockerized FastAPI serving.",
    category: "AI & LLM",
    tags: [
      "PyTorch",
      "PEFT / LoRA",
      "TRL DPO",
      "KL Distillation",
      "FastAPI",
      "Docker",
    ],
    status: "Active / In Development",
    featuredInCarousel: true,
    accentColor: "#f43f8e",
    problem:
      "Full-parameter fine-tuning of instruction models is memory-prohibitive, while raw supervised fine-tuning lacks human preference alignment and produces footprints too heavy for low-latency deployment.",
    solution:
      "Structured a modular 5-stage adaptation pipeline: base checkpoint loading -> LoRA rank-decomposed fine-tuning via PEFT -> Direct Preference Optimization (DPO) with TRL -> KL-divergence soft-label distillation into a compact student -> Dockerized FastAPI inference.",
    implementation:
      "Applies low-rank adapter matrices (LoRA) over attention projections via Hugging Face PEFT, optimizes chosen-vs-rejected response margins with TRL DPOTrainer without a separate reward model, transfers teacher probability distributions via temperature-scaled KL divergence loss into a smaller student model, benchmarks generation quality/latency across stages, and packages the adapted checkpoint behind a FastAPI Docker service.",
    highlights: [
      "Parameter-efficient LoRA adaptation via Hugging Face PEFT keeping base weights frozen.",
      "Direct Preference Optimization (TRL DPO) aligning model outputs against paired preference data.",
      "KL-divergence soft-label knowledge distillation compressing teacher behavior into a faster student.",
      "Stage-by-stage evaluation & comparison feeding a containerized FastAPI inference endpoint.",
    ],
    caveats: [
      "Source repository is not currently public on GitHub (Configurable / Private Repo); specifications reflect project architecture.",
    ],
    stack: [
      "PyTorch",
      "Hugging Face Transformers",
      "PEFT (LoRA)",
      "TRL (DPO)",
      "KL Knowledge Distillation",
      "FastAPI",
      "Docker",
    ],
    architecture: {
      summary:
        "Five-stage LLM post-training pipeline transforming a frozen base model through LoRA, DPO, KL distillation, and FastAPI container serving.",
      dataFlow: [
        "Load quantized/frozen Base Model checkpoint.",
        "Train LoRA low-rank adapters (PEFT) on domain instruction pairs.",
        "Align policy via TRL DPO on chosen/rejected preference pairs.",
        "Distill soft logits via temperature-scaled KL divergence into compact student -> FastAPI Docker API.",
      ],
      nodes: [
        {
          id: "base",
          label: "Base Foundation Model",
          role: "Frozen Pretrained Weights",
          layer: "data",
          tech: "Hugging Face",
        },
        {
          id: "lora",
          label: "LoRA Adaptation (PEFT)",
          role: "Low-Rank Attention Adapters",
          layer: "ai",
          tech: "PEFT · Frozen Backbone",
        },
        {
          id: "dpo",
          label: "DPO Alignment (TRL)",
          role: "Chosen vs Rejected Preference Loss",
          layer: "compute",
          tech: "TRL DPOTrainer",
        },
        {
          id: "distill",
          label: "KL Distillation",
          role: "Soft-Label Teacher -> Student Transfer",
          layer: "ai",
          tech: "Temperature KL Divergence",
        },
        {
          id: "serve",
          label: "FastAPI Docker Inference",
          role: "Evaluated Production Endpoint",
          layer: "gateway",
          tech: "FastAPI · Docker",
        },
      ],
      edges: [
        { from: "base", to: "lora", label: "Frozen Weights" },
        { from: "lora", to: "dpo", label: "SFT Adapter" },
        { from: "dpo", to: "distill", label: "Teacher Logits" },
        { from: "distill", to: "serve", label: "Compact Student" },
      ],
    },
    decisions: [
      {
        title: "DPO over PPO RLHF",
        choice: "Use TRL Direct Preference Optimization instead of a 4-model PPO loop.",
        rationale:
          "Eliminates training a separate reward model and critic network, stabilizing preference alignment on single-GPU setups.",
      },
      {
        title: "Soft-Label KL Distillation Post-Alignment",
        choice: "Distill from the DPO-aligned teacher rather than the raw SFT checkpoint.",
        rationale:
          "Preserves preference calibration inside the smaller deployment footprint.",
      },
    ],
    results: [
      {
        metric: "5-Stage",
        label: "Post-Training Pipeline",
        detail: "Base -> LoRA -> DPO -> KL Distillation -> FastAPI Docker (Private Repo)",
        verified: false,
      },
      {
        metric: "Private",
        label: "Configurable / Private Repo",
        detail: "Architecture documented; public GitHub mirror configurable",
        verified: false,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik",
    screenshots: [],
  },
  {
    id: "agentic-ai-system",
    slug: "agentic-ai-system",
    indexLabel: "05",
    title: "Advanced Agentic AI System",
    subtitle: "LangGraph StateGraph Router, Checkpointed Memory & Local Triage",
    tagline:
      "Stateful multi-node LangGraph routing and agentic orchestration with SqliteSaver checkpointing, Groq 120B inference, structured routing, and privacy-first local document triage.",
    category: "AI & LLM",
    tags: [
      "LangGraph",
      "StateGraph",
      "SqliteSaver",
      "Groq 120B",
      "FastAPI",
      "NiceGUI",
    ],
    status: "Complete",
    featuredInCarousel: true,
    accentColor: "#8b5cf6",
    problem:
      "Single-prompt LLM chatbots conflate domain contexts, lose multi-turn thread state on restarts, and hallucinate answers when source documents are silent or ambiguous.",
    solution:
      "Built a deterministic LangGraph StateGraph router (`Kalvabhavik/langgraph_project`) with persistent `SqliteSaver` thread checkpoints and specialist domain nodes, paired with an on-device legal triage architecture (`Kalvabhavik/openneuron` fork) featuring BM25 evidence coverage gates and prompt-injection refusal.",
    implementation:
      "In `langgraph_project`, an LLM classifier node categorizes queries into `DSA`, `OS`, `CN`, `AI`, or `DEFAULT`, dispatching via conditional StateGraph edges to domain-tailored prompts powered by Groq `openai/gpt-oss-120b` before appending curated learning resources and persisting state to `checkpoints.db` with a NiceGUI thread UI. Complemented by the `openneuron` fork (FastAPI + LangGraph + Ollama `gemma3:1b` bound strictly to `127.0.0.1` with 2.03s p50 CPU latency, BM25 coverage checks, and SQLite telemetry).",
    highlights: [
      "Conditional LangGraph StateGraph routing across 5 specialist handlers (`DSA`, `OS`, `CN`, `AI`, `DEFAULT`) plus downstream Resources node.",
      "Persistent multi-turn conversation checkpointing via `SqliteSaver` (`checkpoints.db`) and NiceGUI thread-history interface.",
      "Groq `openai/gpt-oss-120b` structured classification and domain synthesis.",
      "Related `openneuron` fork demonstrates local BM25 evidence gating ('document is silent' refusal) and 2.03s p50 CPU latency.",
    ],
    caveats: [
      "`Kalvabhavik/langgraph_project` requires `GROQ_API_KEY` at runtime and has no automated test suite; `Kalvabhavik/openneuron` is a fork of `ZERODAY-2026/openneuron`.",
    ],
    stack: [
      "Python",
      "LangGraph (StateGraph)",
      "SqliteSaver",
      "LangChain Groq (openai/gpt-oss-120b)",
      "NiceGUI",
      "FastAPI",
      "Ollama (gemma3:1b)",
      "BM25",
    ],
    architecture: {
      summary:
        "Stateful LangGraph StateGraph combining structured classification, specialist nodes, citation/evidence checks, and SQLite thread persistence.",
      dataFlow: [
        "User query enters StateGraph and loads thread history from SqliteSaver (checkpoints.db).",
        "Structured Router classifies intent (DSA / OS / CN / AI / DEFAULT) via conditional edges.",
        "Specialist node retrieves context/tools, generates response, and runs citation & self-eval check.",
        "Low-confidence or silent-doc cases trigger retry / HITL escalation; Resources node appends follow-up material.",
      ],
      nodes: [
        {
          id: "query",
          label: "User Query & UI",
          role: "NiceGUI Thread Interface",
          layer: "client",
          tech: "NiceGUI · Thread IDs",
        },
        {
          id: "router",
          label: "Structured Router",
          role: "Conditional Intent Classifier",
          layer: "ai",
          tech: "LangGraph StateGraph",
        },
        {
          id: "specialists",
          label: "Domain Specialists",
          role: "DSA · OS · CN · AI · Default",
          layer: "compute",
          tech: "Groq gpt-oss-120b",
        },
        {
          id: "eval",
          label: "Citation & Self-Eval",
          role: "BM25 Grounding · Retry / HITL Gate",
          layer: "security",
          tech: "Refusal / Escalation",
        },
        {
          id: "memory",
          label: "SqliteSaver Memory",
          role: "Persistent Checkpoints & Resources",
          layer: "data",
          tech: "checkpoints.db",
        },
      ],
      edges: [
        { from: "query", to: "router", label: "TypedDict State" },
        { from: "router", to: "specialists", label: "Conditional Edge" },
        { from: "specialists", to: "eval", label: "Draft + Citations" },
        { from: "eval", to: "specialists", label: "Retry Loop" },
        { from: "eval", to: "memory", label: "Checkpoint & Return" },
      ],
    },
    decisions: [
      {
        title: "Explicit StateGraph Routing over Single Mega-Prompt",
        choice: "Separate classification node with typed conditional edges to domain prompts.",
        rationale:
          "Improves domain precision (e.g., algorithmic complexity in DSA vs kernel scheduling in OS) and makes execution paths inspectable.",
        tradeoff:
          "Adds one extra classifier LLM hop per user turn.",
      },
      {
        title: "SqliteSaver Thread Checkpointing",
        choice: "Persist graph state snapshots locally in SQLite.",
        rationale:
          "Enables deterministic resumable threads across UI reloads without external Redis infrastructure.",
      },
    ],
    results: [
      {
        metric: "5 Nodes",
        label: "Conditional Domain Routing",
        detail: "DSA, OS, CN, AI, and Default specialists + Resources synthesizer",
        verified: true,
      },
      {
        metric: "SqliteSaver",
        label: "Checkpointed Memory",
        detail: "Persistent multi-thread state in checkpoints.db with NiceGUI UI",
        verified: true,
      },
      {
        metric: "2.03s p50",
        label: "Local Triage Latency (openneuron fork)",
        detail: "127.0.0.1 FastAPI + Ollama gemma3:1b CPU benchmark in forked repo",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/langgraph_project",
    screenshots: [],
  },
  {
    id: "qfis-finforge",
    slug: "qfis-finforge",
    indexLabel: "06",
    title: "Q-FIS FinForge",
    subtitle: "Modular DAG AI Framework & Financial Annual-Report RAG",
    tagline:
      "Scratch-first composable AI pipeline engine (BaseComponent, ComponentRegistry, YAML DAGs, CLI) paired with a hand-built RAG system over Indian corporate annual reports.",
    category: "AI & LLM",
    tags: ["Python", "DAG Pipeline", "RAG", "Pydantic v2", "CLI", "Q-FIS"],
    status: "Active / In Development",
    featuredInCarousel: true,
    accentColor: "#6324f2",
    problem:
      "Heavy orchestration frameworks obscure simple RAG mechanics behind opaque abstractions, making financial document parsing, token budgeting, and citation auditing harder to inspect.",
    solution:
      "Co-engineered `Finforge-ai` (a lightweight typed DAG component engine with YAML serialization and CLI runner) alongside `Finforge-vanilla` (a transparent from-scratch RAG pipeline for annual reports).",
    implementation:
      "Contributed 8 verified commits to `Q-FIS/Finforge-ai` covering `finforge` CLI commands, topological DAG pipeline runner/exporter (Mermaid/DOT/Markdown), pipeline UI, and test coverage; and 6 commits/PR merges to `Q-FIS/Finforge-vanilla` spanning PDF parsing, chunking, generation, token counting, and citation scoring.",
    highlights: [
      "BaseComponent lifecycle contracts, ComponentRegistry, and topological DAG Pipeline execution in `Finforge-ai`.",
      "CLI runner, safe YAML pipeline serialization, and automated Mermaid/DOT/Markdown diagram export.",
      "End-to-end annual report RAG pipeline (`Finforge-vanilla`) with token counting and citation verification.",
      "Typed with Pydantic v2, mypy, ruff, and pytest under Q-FIS IIIT Dharwad.",
    ],
    caveats: [
      "`Q-FIS/Finforge-ai` is explicitly labeled pre-alpha (`0.1.0.dev0`) and not yet published on PyPI; both are multi-contributor Q-FIS club projects.",
    ],
    stack: [
      "Python 3.11+",
      "Pydantic v2",
      "YAML",
      "CLI (finforge)",
      "pytest",
      "ruff",
      "mypy",
      "uv",
    ],
    architecture: {
      summary:
        "Composable BaseComponent DAG runtime (`Finforge-ai`) paired with a transparent annual-report RAG execution pipeline (`Finforge-vanilla`).",
      dataFlow: [
        "Annual report PDFs are parsed, cleaned, and chunked into indexed spans.",
        "ComponentRegistry wires typed BaseComponents into a topological DAG Pipeline.",
        "Retriever + Token Counter assemble bounded prompt context for LLM generation.",
        "Citation checker validates grounded figures; exporter outputs Mermaid/DOT reports.",
      ],
      nodes: [
        {
          id: "pdf",
          label: "Annual Report Parser",
          role: "PDF -> Clean Chunks",
          layer: "data",
          tech: "Finforge-vanilla",
        },
        {
          id: "registry",
          label: "ComponentRegistry",
          role: "BaseComponent Contracts & YAML",
          layer: "compute",
          tech: "Pydantic v2",
        },
        {
          id: "dag",
          label: "Topological DAG Runner",
          role: "Pipeline Execution & CLI",
          layer: "ai",
          tech: "finforge CLI",
        },
        {
          id: "citations",
          label: "Generator & Citation Check",
          role: "Token Budget + Grounding Score",
          layer: "security",
          tech: "Mermaid / MD Export",
        },
      ],
      edges: [
        { from: "pdf", to: "registry", label: "Chunks" },
        { from: "registry", to: "dag", label: "DAG Graph" },
        { from: "dag", to: "citations", label: "Context + Prompt" },
      ],
    },
    decisions: [
      {
        title: "Scratch-First Typed Components over Monolithic Chains",
        choice: "Define strict Pydantic BaseComponent input/output contracts with YAML DAGs.",
        rationale:
          "Keeps every retrieval, token-counting, and generation step testable and exportable without framework lock-in.",
      },
    ],
    results: [
      {
        metric: "14",
        label: "Verified Org Commits",
        detail: "8 commits in Q-FIS/Finforge-ai + 6 commits/merges in Finforge-vanilla",
        verified: true,
      },
      {
        metric: "0.1.0.dev0",
        label: "Framework Release Stage",
        detail: "Pre-alpha modular DAG CLI, exporter, and pytest/mypy suite",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Q-FIS/Finforge-ai",
    screenshots: [],
  },
  {
    id: "lamp-arch",
    slug: "lamp-arch",
    indexLabel: "07",
    title: "LAMP-ARCH",
    subtitle: "Interactive 3D Campus Game for LAMP Stack & Cloud Systems",
    tagline:
      "Live Next.js 16 + Three.js / React Three Fiber 3D campus quest teaching Linux, Apache, MySQL, PHP, and AWS through engineering missions and an in-browser terminal.",
    category: "Full-Stack",
    tags: ["Next.js 16", "React 19", "Three.js", "R3F", "Zustand", "Supabase"],
    status: "Complete",
    featuredInCarousel: false,
    accentColor: "#2ec5e8",
    problem:
      "Server administration and LAMP stack architecture concepts are traditionally taught through static slides rather than hands-on spatial problem solving.",
    solution:
      "Built a live 3D interactive campus game (`LAMP: The Server Quest`) where players navigate 3D environments, talk to NPCs, complete company missions (`BF-001`, `NC-001`), and pass procedure rubrics via an integrated terminal and AI tutor.",
    implementation:
      "Engineered on Next.js 16.3.6, React 19.2.8, Three.js 0.186.1, React Three Fiber 9.8.1, Drei 10.7.9, Zustand 5 state management, Supabase persistence, and Tailwind CSS v4, with Vitest and Playwright test tooling and Vercel production hosting.",
    highlights: [
      "Live deployed 3D campus world at lamp-arch.vercel.app (HTTP 200 verified).",
      "Company-scoped systems missions (ByteForge BF-001, NexaCore NC-001) with procedure rubric validation.",
      "Integrated in-browser terminal panel, leaderboard, and AI tutor API.",
    ],
    caveats: [
      "Root README.md is blank; full project documentation lives in `docs/SERVER_QUEST.md`.",
    ],
    stack: [
      "Next.js 16.3.6",
      "React 19.2.8",
      "Three.js 0.186.1",
      "React Three Fiber 9.8.1",
      "Drei",
      "Zustand 5",
      "Supabase",
      "Tailwind CSS v4",
    ],
    architecture: {
      summary:
        "Browser-native Three.js / R3F simulation backed by Zustand mission state, terminal rubric evaluator, and Supabase leaderboards.",
      dataFlow: [
        "Player explores 3D React Three Fiber campus and accepts ByteForge / NexaCore missions.",
        "Zustand tracks mission steps while the in-browser terminal validates Linux/Apache/MySQL/PHP procedures.",
        "Tutor API assists stuck players; Supabase persists progress and leaderboard scores.",
      ],
      nodes: [
        {
          id: "r3f",
          label: "Three.js / R3F Campus",
          role: "3D World, NPCs & Camera Controls",
          layer: "client",
          tech: "Three 0.186 · Drei",
        },
        {
          id: "zustand",
          label: "Mission & Terminal Engine",
          role: "Procedure Rubrics (BF-001 / NC-001)",
          layer: "compute",
          tech: "Zustand 5 · Next.js 16",
        },
        {
          id: "tutor",
          label: "AI Tutor & Supabase",
          role: "Guided Hints & Leaderboard Storage",
          layer: "data",
          tech: "Supabase · Vercel",
        },
      ],
      edges: [
        { from: "r3f", to: "zustand", label: "Mission Triggers" },
        { from: "zustand", to: "tutor", label: "Rubric Scores" },
      ],
    },
    decisions: [
      {
        title: "Zustand Store Bridging 3D Canvas & Terminal DOM",
        choice: "Decouple Three.js scene loop from React DOM terminal overlays via Zustand.",
        rationale:
          "Prevents R3F frame-loop re-renders when typing commands or streaming tutor hints.",
      },
    ],
    results: [
      {
        metric: "Live",
        label: "Production Deployment",
        detail: "Verified HTTP 200 live at lamp-arch.vercel.app",
        verified: true,
      },
      {
        metric: "3D + CLI",
        label: "Interactive Quest Loop",
        detail: "Combines R3F spatial navigation with terminal rubric grading",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/LAMP-ARCH",
    demoUrl: "https://lamp-arch.vercel.app",
    screenshots: [],
  },
  {
    id: "neon-city-chat",
    slug: "neon-city-chat",
    indexLabel: "08",
    title: "Neon City Chat App",
    subtitle: "Real-Time Flutter & Firestore Arcade Messaging App",
    tagline:
      "Cross-platform Flutter chat application backed by Firebase Cloud Firestore with glassmorphic neon UI, real-time message streams, and a published Android APK release.",
    category: "Mobile & Flutter",
    tags: ["Flutter", "Dart", "Cloud Firestore", "Glass Kit", "Android APK"],
    status: "Complete",
    featuredInCarousel: false,
    accentColor: "#f43f8e",
    problem:
      "Built a responsive real-time messaging client in Flutter that syncs multi-user chat streams instantly while delivering a cohesive retro-arcade visual identity.",
    solution:
      "Implemented a Flutter + Firebase Cloud Firestore messaging pipeline with glassmorphic UI containers, Press Start 2P arcade typography, animated text states, and a packaged Android release APK.",
    implementation:
      "Connects Flutter StreamBuilders to Cloud Firestore collections for low-latency message updates, styled with `glass_kit`, `animated_text_kit`, and `google_fonts`, and distributed via GitHub Releases (`app-release.apk`).",
    highlights: [
      "Real-time Firebase Cloud Firestore message synchronization.",
      "Glassmorphic neon-arcade UI verified via real device screenshot (`sbchat-neon.png`).",
      "Packaged downloadable Android APK release (`app-release.apk`) hosted on GitHub Releases.",
    ],
    caveats: [
      "Authentication flow hardening is ongoing; two external `cdn.corenexis.com` image URLs in the upstream README return 404 (verified local screenshot used here).",
    ],
    stack: [
      "Flutter / Dart",
      "Firebase Cloud Firestore",
      "glass_kit",
      "animated_text_kit",
      "google_fonts",
    ],
    architecture: {
      summary:
        "Flutter reactive StreamBuilder client synchronized directly with Firebase Cloud Firestore collections.",
      dataFlow: [
        "Flutter client opens live StreamBuilder subscription to Cloud Firestore.",
        "Outgoing messages write atomic timestamped documents to Firestore.",
        "Incoming snapshots update glassmorphic chat threads across connected devices.",
      ],
      nodes: [
        {
          id: "flutter",
          label: "Flutter Neon UI",
          role: "StreamBuilder Chat & Glassmorphic Shell",
          layer: "client",
          tech: "Dart · glass_kit",
        },
        {
          id: "firestore",
          label: "Cloud Firestore",
          role: "Real-Time Document Sync & Persistence",
          layer: "data",
          tech: "Firebase SDK",
        },
      ],
      edges: [{ from: "flutter", to: "firestore", label: "Realtime Snapshots" }],
    },
    decisions: [
      {
        title: "Firestore Snapshot Streams over Polling",
        choice: "Bind Flutter chat list directly to Firestore real-time snapshots.",
        rationale:
          "Delivers sub-second message updates across devices without managing a custom WebSocket server.",
      },
    ],
    results: [
      {
        metric: "APK",
        label: "Android Release Artifact",
        detail: "Verified downloadable app-release.apk on GitHub Releases",
        verified: true,
      },
      {
        metric: "Realtime",
        label: "Cloud Firestore Sync",
        detail: "Live snapshot message delivery with verified mobile UI capture",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/sbchat",
    demoUrl: "https://github.com/Kalvabhavik/sbchat/releases/download/app/app-release.apk",
    screenshots: [
      {
        src: "/images/projects/sbchat-neon.png",
        alt: "Neon City Chat App Flutter real-time messaging interface",
        caption: "Neon City Chat App (sbchat) running on Android",
      },
    ],
    flutterShowcase: {
      platforms: ["Android", "iOS"],
      stateManagement: "StreamBuilder + StatefulWidget",
      sdkPackages: [
        "cloud_firestore",
        "glass_kit",
        "animated_text_kit",
        "google_fonts",
      ],
      highlightFeature:
        "Real-time Firestore snapshot chat streams wrapped in a custom neon-arcade glassmorphic UI with compiled Android APK.",
      accentGradient: ["#f43f8e", "#6324f2"],
      screenTitles: ["Arcade Lobby", "Live Neon Chat Stream", "Android Release Build"],
    },
  },
  {
    id: "voice2vitals",
    slug: "voice2vitals",
    indexLabel: "09",
    title: "Voice2Vitals",
    subtitle: "Flutter Voice Intake & Structured Clinical/Finance Workflows",
    tagline:
      "Multi-role Flutter application using Riverpod, Supabase, speech-to-text, fl_chart analytics, and automated PDF prescription export for Medical and Finance intake.",
    category: "Mobile & Flutter",
    tags: [
      "Flutter",
      "Riverpod",
      "Supabase",
      "speech_to_text",
      "PDF Export",
      "go_router",
    ],
    status: "Experimental",
    featuredInCarousel: false,
    accentColor: "#2ec5e8",
    problem:
      "Clinical intake and financial advisory onboarding require repetitive manual form-filling across 14+ fields while practitioners still need structured PDF records and session logs.",
    solution:
      "Built a dual-track (Medical & Finance) Flutter platform with voice transcription hooks (`speech_to_text`, `record`), Riverpod state management, `go_router` role flows, Supabase PostgreSQL persistence, `fl_chart` dashboards, and printable PDF prescription generation.",
    implementation:
      "Implements role-specific views for Doctor Dashboard, Record Session, Patient Intake, Finance Agent Review, and Customer Call UI backed by `supabase_flutter` schemas and `pdf`/`printing` export generators.",
    highlights: [
      "Dual-domain Medical (Doctor/Patient) & Finance (Agent/Customer) Flutter workflows.",
      "Live `speech_to_text` audio capture wiring and 14-field structured medical intake.",
      "Automated PDF prescription generation (`pdf` / `printing`) and Supabase session storage.",
    ],
    caveats: [
      "Inspection of `patient_ai_chat_screen.dart`, `agent_ai_screen.dart`, and `record_session_screen.dart` confirms conversational turns currently use scripted `_aiQuestions`/`_patientResponses` and `_mockData` fallback maps alongside `speech_to_text` and Supabase persistence rather than a live LLM backend.",
    ],
    stack: [
      "Flutter / Dart",
      "Riverpod",
      "go_router",
      "Supabase (PostgreSQL)",
      "speech_to_text",
      "record",
      "fl_chart",
      "pdf / printing",
    ],
    architecture: {
      summary:
        "Riverpod-coordinated Flutter client connecting voice capture, role-based intake screens, PDF generation, and Supabase PostgreSQL.",
      dataFlow: [
        "go_router dispatches into Medical or Finance role workflows.",
        "speech_to_text & record capture spoken intake alongside scripted conversation prompts.",
        "Riverpod providers populate structured 14-field records persisted to Supabase.",
        "pdf/printing packages render downloadable clinical prescriptions.",
      ],
      nodes: [
        {
          id: "voice",
          label: "Voice Capture & UI",
          role: "speech_to_text · Medical/Finance Flows",
          layer: "client",
          tech: "Flutter · go_router",
        },
        {
          id: "riverpod",
          label: "Riverpod State Layer",
          role: "14-Field Structured Mapping & PDF Gen",
          layer: "compute",
          tech: "Riverpod · pdf/printing",
        },
        {
          id: "supabase",
          label: "Supabase PostgreSQL",
          role: "Session & Intake Persistence",
          layer: "data",
          tech: "supabase_flutter",
        },
      ],
      edges: [
        { from: "voice", to: "riverpod", label: "Transcripts" },
        { from: "riverpod", to: "supabase", label: "Structured Records" },
      ],
    },
    decisions: [
      {
        title: "Riverpod + go_router Role Separation",
        choice: "Isolate Medical and Finance workflows behind typed go_router routes and Riverpod providers.",
        rationale:
          "Keeps shared audio recording, Supabase auth, and PDF export utilities decoupled from domain screens.",
      },
    ],
    results: [
      {
        metric: "14-Field",
        label: "Structured Medical Intake",
        detail: "Paired with automated PDF prescription generation & fl_chart views",
        verified: true,
      },
      {
        metric: "2 Domains",
        label: "Medical & Finance Flows",
        detail: "Hackathon prototype (IDRP / Hack2Future); scripted AI chat fallback",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/Voice2vitals",
    screenshots: [
      {
        src: "/images/projects/voice2vitals-medical.png",
        alt: "Voice2Vitals Medical intake visual backdrop",
        caption: "Medical Intake & Clinical Prescription Workflow Asset",
      },
      {
        src: "/images/projects/voice2vitals-finance.png",
        alt: "Voice2Vitals Finance advisory visual backdrop",
        caption: "Finance Agent & Customer Intake Workflow Asset",
      },
    ],
    flutterShowcase: {
      platforms: ["Android", "iOS", "Web"],
      stateManagement: "Riverpod + go_router",
      sdkPackages: [
        "supabase_flutter",
        "speech_to_text",
        "record",
        "fl_chart",
        "pdf",
        "printing",
      ],
      highlightFeature:
        "Voice-assisted 14-field clinical intake with automated PDF prescription export and Supabase persistence.",
      accentGradient: ["#2ec5e8", "#6324f2"],
      screenTitles: [
        "Doctor Dashboard",
        "Voice Session Capture",
        "Structured PDF Prescription",
      ],
    },
  },
  {
    id: "lumina-ai",
    slug: "lumina-ai",
    indexLabel: "10",
    title: "Lumina AI",
    subtitle: "Flutter Cross-Platform AI Assistant with Groq Llama 3.3 70B",
    tagline:
      "Glassmorphic Flutter mobile and web assistant integrating Groq Llama 3.3 70B Versatile, rich GPT markdown rendering, Lottie animations, and Cloud Firestore persistence.",
    category: "Mobile & Flutter",
    tags: [
      "Flutter",
      "Groq Llama 3.3 70B",
      "Firestore",
      "gpt_markdown",
      "Lottie",
    ],
    status: "Experimental",
    featuredInCarousel: false,
    accentColor: "#6324f2",
    problem:
      "Delivering fast multi-turn LLM responses inside a mobile Flutter UI with clean code-block markdown rendering and cross-device history.",
    solution:
      "Built a Flutter assistant client connecting Groq's `llama-3.3-70b-versatile` inference API with `gpt_markdown` rendering, `glass_kit` surfaces, Lottie motion cues, and Cloud Firestore chat storage.",
    implementation:
      "Streams prompt completions into `gpt_markdown` rich text views, animates assistant states with `lottie` and `animated_text_kit`, and saves conversation logs to Firebase Cloud Firestore.",
    highlights: [
      "Low-latency Groq `llama-3.3-70b-versatile` chat integration in Flutter.",
      "Rich code/LaTeX markdown formatting via `gpt_markdown` and `glass_kit` UI.",
      "Persistent conversation threads stored in Firebase Cloud Firestore.",
    ],
    caveats: [
      "Prototype architecture note: `lib/data.dart` currently embeds a client-side Groq bearer token directly in Flutter code; requires moving calls behind a backend token proxy and rotating keys before production distribution.",
    ],
    stack: [
      "Flutter / Dart",
      "Groq API (llama-3.3-70b-versatile)",
      "Firebase Cloud Firestore",
      "gpt_markdown",
      "glass_kit",
      "lottie",
    ],
    architecture: {
      summary:
        "Cross-platform Flutter chat client pairing Groq Llama 3.3 70B inference with Cloud Firestore history.",
      dataFlow: [
        "Flutter client captures prompt and dispatches completion request to Groq Llama 3.3 70B.",
        "Response renders via gpt_markdown inside glassmorphic message cards.",
        "Conversation turns persist to Firebase Cloud Firestore.",
      ],
      nodes: [
        {
          id: "ui",
          label: "Flutter + gpt_markdown",
          role: "Glassmorphic Chat & Lottie States",
          layer: "client",
          tech: "Dart · glass_kit",
        },
        {
          id: "groq",
          label: "Groq Inference API",
          role: "Llama 3.3 70B Versatile",
          layer: "ai",
          tech: "Requires Backend Proxy",
        },
        {
          id: "db",
          label: "Cloud Firestore",
          role: "Chat History Sync",
          layer: "data",
          tech: "Firebase",
        },
      ],
      edges: [
        { from: "ui", to: "groq", label: "REST Completion" },
        { from: "ui", to: "db", label: "Persist Turns" },
      ],
    },
    decisions: [
      {
        title: "gpt_markdown over Plain Text Bubbles",
        choice: "Render assistant replies through `gpt_markdown`.",
        rationale:
          "Supports fenced code blocks, tables, and structured lists natively in Flutter widgets.",
        tradeoff:
          "Direct client-side API key usage in `lib/data.dart` must be refactored behind a server proxy for production.",
      },
    ],
    results: [
      {
        metric: "70B",
        label: "Llama 3.3 Model Integration",
        detail: "Fast Groq inference paired with Firestore persistence (prototype)",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/lumina_ai",
    screenshots: [],
    flutterShowcase: {
      platforms: ["Android", "iOS", "Web"],
      stateManagement: "StatefulWidget + Firestore Streams",
      sdkPackages: [
        "cloud_firestore",
        "gpt_markdown",
        "glass_kit",
        "lottie",
        "animated_text_kit",
      ],
      highlightFeature:
        "Rich markdown & code rendering for Groq Llama 3.3 70B completions with Lottie motion states.",
      accentGradient: ["#6324f2", "#2ec5e8"],
      screenTitles: ["Prompt Composer", "Markdown Code Card", "Firestore Thread Log"],
    },
  },
  {
    id: "grade-calculator",
    slug: "grade-calculator",
    indexLabel: "11",
    title: "Grade Calculator",
    subtitle: "Flutter Web + Flask Fuzzy Excel Grading & Statistical Curve Engine",
    tagline:
      "Full-stack academic grading tool combining a Flutter cross-platform frontend with a Python Flask, RapidFuzz, Pandas, and NumPy statistical curve engine.",
    category: "Full-Stack",
    tags: ["Flutter Web", "Python Flask", "RapidFuzz", "Pandas", "NumPy"],
    status: "Complete",
    featuredInCarousel: false,
    accentColor: "#b6ff46",
    problem:
      "Instructors grading multi-component marksheets face inconsistent Excel column names and tedious manual mean/standard-deviation (mu +/- sigma) curve tuning across divisions.",
    solution:
      "Contributed 11 commits to this collaborative Flutter + Flask full-stack utility featuring RapidFuzz synonym column matching, custom weightages, statistical grading curves, and Render Blueprint deployment config.",
    implementation:
      "Flutter Web/Mobile client uploads spreadsheets and configures weights/curve modes (strict, moderate, lenient, bellcurve, flat, manual). Python Flask + Gunicorn processes sheets using OpenPyXL, Pandas, NumPy, and RapidFuzz for fuzzy column resolution.",
    highlights: [
      "RapidFuzz automated synonym column matching with manual override controls.",
      "Pandas & NumPy mu +/- sigma statistical grading curves across individual and team divisions.",
      "Excel template export via OpenPyXL and deploy-ready `render.yaml` Gunicorn configuration.",
    ],
    caveats: [
      "Forked from `pragna1004/Grade-Calculator` with 11 verified commits contributed by Kalva Bhavik.",
    ],
    stack: [
      "Flutter (Web / Mobile / Desktop)",
      "Python Flask",
      "RapidFuzz",
      "Pandas",
      "NumPy",
      "OpenPyXL",
      "Gunicorn",
    ],
    architecture: {
      summary:
        "Flutter Web/Mobile client communicating with a Flask + Pandas/NumPy spreadsheet computation backend.",
      dataFlow: [
        "Instructor uploads Excel marksheet from Flutter Web/Mobile UI.",
        "Flask API maps messy column headers with RapidFuzz and computes weighted totals in Pandas.",
        "NumPy calculates mu +/- sigma grade cutoffs and exports graded OpenPyXL workbooks.",
      ],
      nodes: [
        {
          id: "flutter-web",
          label: "Flutter Web / Mobile",
          role: "Weighting & Curve Controls",
          layer: "client",
          tech: "Dart · Flutter",
        },
        {
          id: "flask",
          label: "Flask + RapidFuzz",
          role: "Fuzzy Column Matching & API",
          layer: "compute",
          tech: "Python · Gunicorn",
        },
        {
          id: "pandas",
          label: "Pandas / NumPy Engine",
          role: "μ ± σ Statistical Curves & OpenPyXL",
          layer: "data",
          tech: "Excel Export",
        },
      ],
      edges: [
        { from: "flutter-web", to: "flask", label: "Excel Upload" },
        { from: "flask", to: "pandas", label: "Curve Compute" },
      ],
    },
    decisions: [
      {
        title: "RapidFuzz Header Matching before Strict Validation",
        choice: "Infer column intent via fuzzy string similarity with interactive overrides.",
        rationale:
          "Eliminates brittle CSV/Excel template rejections when TAs rename columns slightly.",
      },
    ],
    results: [
      {
        metric: "11 Commits",
        label: "Verified Contributions",
        detail: "Full-stack Flutter Web + Flask integration and deployment wiring",
        verified: true,
      },
      {
        metric: "6 Modes",
        label: "Statistical Curve Presets",
        detail: "Strict, moderate, lenient, bellcurve, flat, and manual cutoffs",
        verified: true,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik/Grade-Calculator",
    screenshots: [],
    flutterShowcase: {
      platforms: ["Web", "Android", "Desktop"],
      stateManagement: "StatefulWidget + REST Multipart Upload",
      sdkPackages: ["http", "file_picker", "fl_chart"],
      highlightFeature:
        "Interactive grading curve tuner driving a Python Pandas/NumPy and RapidFuzz backend.",
      accentGradient: ["#b6ff46", "#2ec5e8"],
      screenTitles: ["Sheet Column Mapper", "μ ± σ Curve Preview", "Workbook Export"],
    },
  },
  {
    id: "phishing-detector",
    slug: "phishing-detector",
    indexLabel: "12",
    title: "Phishing Website Detector",
    subtitle: "Random Forest Security Classifier on 11,055 UCI Websites",
    tagline:
      "Supervised ML threat-detection pipeline classifying malicious URLs and domain signals using Random Forest (97.4% accuracy, 0.98 F1) benchmarked against Logistic Regression.",
    category: "Systems & Security",
    tags: [
      "Python",
      "scikit-learn",
      "Random Forest",
      "Logistic Regression",
      "UCI Dataset",
    ],
    status: "Complete",
    featuredInCarousel: false,
    accentColor: "#2ec5e8",
    problem:
      "Rule-based URL blocklists miss newly registered phishing domains that mimic legitimate certificate, subdomain, and anchor-tag structures.",
    solution:
      "Trained an ensemble Random Forest classifier over 30 structural URL, SSL, and HTML feature signals from the UCI Phishing Websites dataset (11,055 samples), evaluated directly against a Logistic Regression baseline.",
    implementation:
      "Preprocessed the 11,055-sample UCI feature matrix in scikit-learn, compared linear decision boundaries (Logistic Regression) with bagged decision trees (Random Forest) to capture non-linear feature interactions across domain age, HTTPS tokens, and anchor behavior.",
    highlights: [
      "Evaluated on the 11,055-website UCI Phishing Websites feature dataset.",
      "Random Forest achieved 97.4% reported accuracy and 0.98 F1 score.",
      "Benchmarked against a Logistic Regression linear baseline to quantify non-linear gain.",
    ],
    caveats: [
      "Source repository is not currently public on GitHub (Configurable / Private Repo); metrics reflect project benchmark.",
    ],
    stack: ["Python", "scikit-learn", "Random Forest", "Logistic Regression", "Pandas"],
    architecture: {
      summary:
        "Feature-extraction and supervised classification pipeline comparing Random Forest ensembles against Logistic Regression.",
      dataFlow: [
        "Extract 30 URL, SSL, and DOM behavioral features from 11,055 UCI samples.",
        "Train Logistic Regression baseline and Random Forest ensemble.",
        "Evaluate accuracy (97.4%) and F1 (0.98) for binary phishing verdict.",
      ],
      nodes: [
        {
          id: "features",
          label: "UCI 30-Feature Matrix",
          role: "11,055 Website Security Signals",
          layer: "data",
          tech: "URL · SSL · HTML",
        },
        {
          id: "baseline",
          label: "Logistic Regression",
          role: "Linear Classification Baseline",
          layer: "compute",
          tech: "scikit-learn",
        },
        {
          id: "rf",
          label: "Random Forest Classifier",
          role: "97.4% Acc · 0.98 F1 Verdict",
          layer: "security",
          tech: "Ensemble Trees",
        },
      ],
      edges: [
        { from: "features", to: "baseline", label: "Split Train/Test" },
        { from: "features", to: "rf", label: "Bagged Ensembles" },
      ],
    },
    decisions: [
      {
        title: "Random Forest over Linear Baseline",
        choice: "Deploy bagged decision trees instead of Logistic Regression alone.",
        rationale:
          "Captures non-linear combinations of suspicious URL length, missing HTTPS tokens, and abnormal anchor ratios.",
      },
    ],
    results: [
      {
        metric: "97.4%",
        label: "Classification Accuracy",
        detail: "Random Forest on 11,055-website UCI dataset (Private Repo)",
        verified: false,
      },
      {
        metric: "0.98 F1",
        label: "Harmonic Precision/Recall",
        detail: "Outperformed Logistic Regression baseline (Private Repo)",
        verified: false,
      },
    ],
    repoUrl: "https://github.com/Kalvabhavik",
    screenshots: [],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "icpc-regionalist-2026",
    indexLabel: "01",
    role: "ICPC Regionalist 2026",
    organization: "International Collegiate Programming Contest (ICPC)",
    location: "India Regionals",
    period: "2026",
    type: "milestone",
    markerColor: "cyan",
    summary:
      "Qualified for the ICPC Regional Contest 2026, applying C++ algorithmic problem solving across graphs, dynamic programming, greedy optimization, and number theory under strict contest time constraints.",
    highlights: [
      "Qualified for the 2026 ICPC Regional Contest.",
      "Core focus on C++ STL, graph algorithms, DP, and asymptotic complexity optimization.",
    ],
    skills: ["C++", "Algorithms", "Graph Theory", "Dynamic Programming"],
    verified: false,
  },
  {
    id: "qfis-core-ml",
    indexLabel: "02",
    role: "Core ML Team",
    organization: "Q-FIS — IIIT Dharwad",
    location: "Dharwad, India",
    period: "2025 – Present",
    type: "experience",
    markerColor: "violet",
    summary:
      "Engineering FinForge, the quantitative finance and AI club's modular AI pipeline framework and annual-report RAG system—leading CLI/runner tooling, RAG generation, and token-counting reviews.",
    highlights: [
      "8 verified commits to Q-FIS/Finforge-ai (finforge CLI, topological DAG runner, Mermaid/DOT exporter, UI, tests).",
      "6 verified commits & PR merges to Q-FIS/Finforge-vanilla covering RAG generation, prompt engineering, and token counting.",
      "Contributed to Q-FIS MarketVerse (Monopoly_QFIS) multi-team trading simulation.",
    ],
    skills: ["Python", "RAG Pipelines", "DAG Systems", "Pydantic v2", "Token Budgeting"],
    verified: true,
  },
  {
    id: "gdg-iiitdwd",
    indexLabel: "03",
    role: "Application Developer",
    organization: "Google Developer Group (GDG) — IIIT Dharwad",
    location: "Dharwad, India",
    period: "2025 – Present",
    type: "experience",
    markerColor: "lime",
    summary:
      "Building and shipping cross-platform Flutter and web applications for the campus Google Developer Group community.",
    highlights: [
      "Developing mobile and web utilities with Flutter, Firebase, and modern TypeScript stacks.",
      "Collaborating with campus engineering teams on technical workshops and product releases.",
    ],
    skills: ["Flutter", "Dart", "Firebase", "TypeScript"],
    verified: false,
  },
  {
    id: "oscode-iiitdwd",
    indexLabel: "04",
    role: "App & Web Developer",
    organization: "OS Code — IIIT Dharwad",
    location: "Dharwad, India",
    period: "2025 – Present",
    type: "leadership",
    markerColor: "pink",
    summary:
      "Active open-source club developer shipping the official OS Code IIIT Dharwad web platform, event gallery, and Avinya 2026 campus fest engineering contributions.",
    highlights: [
      "15 verified commits to oscodeiiitdwd.vercel.app (Next.js, TypeScript, shadcn/ui) and os-code-gallery.",
      "Contributed to Avinya 2026 (avinya-26-flame.vercel.app) Next.js Turborepo festival platform.",
    ],
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Open Source"],
    verified: true,
  },
  {
    id: "education-iiitdwd-iitg",
    indexLabel: "05",
    role: "B.Tech CSE & Minor in DS & AI",
    organization: "IIIT Dharwad · Daksh Gurukul, IIT Guwahati",
    location: "Dharwad / Guwahati, India",
    period: "2025 – 2029",
    type: "education",
    markerColor: "cyan",
    summary:
      "Pursuing B.Tech in Computer Science and Engineering at IIIT Dharwad (CGPA 9.4/10) alongside a Minor in Data Science and Artificial Intelligence from Daksh Gurukul, IIT Guwahati. Prior intermediate studies at Excellencia Junior College, Hyderabad.",
    highlights: [
      "B.Tech CSE, IIIT Dharwad (2025–2029) — CGPA 9.4/10.",
      "Minor in Data Science and Artificial Intelligence — Daksh Gurukul, IIT Guwahati.",
      "Prior education: Excellencia Junior College, Hyderabad.",
    ],
    skills: ["Computer Science", "Data Science", "Artificial Intelligence", "Systems"],
    verified: true,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "icpc-regionalist-2026",
    title: "ICPC Regionalist 2026",
    event: "ICPC Regional Contest",
    year: "2026",
    badge: "ICPC REGIONALIST 2026",
    organization: "International Collegiate Programming Contest",
    description:
      "Qualified for the 2026 ICPC Regional Contest through competitive algorithmic problem solving in C++, covering graph theory, dynamic programming, and combinatorial optimization.",
    highlights: [
      "Qualified for the 2026 ICPC Regional Contest.",
      "High-pressure algorithmic engineering in C++.",
    ],
    verified: false,
  },
  {
    id: "iiitdwd-cgpa",
    title: "Academic Excellence — 9.4 / 10 CGPA",
    event: "B.Tech Computer Science & Engineering",
    year: "2025–2029",
    badge: "CGPA 9.4 / 10",
    organization: "IIIT Dharwad",
    description:
      "Maintaining a 9.4/10 CGPA in Computer Science and Engineering at the Indian Institute of Information Technology, Dharwad while shipping full-stack AI and CV systems.",
    highlights: [
      "IIIT Dharwad 2025 CSE cohort.",
      "Strong foundation in DSA, OS, Computer Networks, and Deep Learning.",
    ],
    verified: false,
  },
  {
    id: "iitg-ds-ai-minor",
    title: "Minor in Data Science & Artificial Intelligence",
    event: "Daksh Gurukul Minor Program",
    year: "2025–Present",
    badge: "IIT GUWAHATI MINOR",
    organization: "Daksh Gurukul, IIT Guwahati",
    description:
      "Concurrent specialization in Data Science and Artificial Intelligence alongside core Computer Science engineering.",
    highlights: [
      "Applied statistical modeling, machine learning, and neural network foundations.",
    ],
    verified: false,
  },
  {
    id: "campus-engineering-ships",
    title: "Production Campus & Club Engineering",
    event: "OS Code · Q-FIS · Avinya 2026",
    year: "2025–2026",
    badge: "VERIFIED SHIPS",
    organization: "IIIT Dharwad Technical Communities",
    description:
      "Verified open-source and production web/AI contributions across OS Code IIIT Dharwad (15 commits), Q-FIS FinForge (14 commits), and Avinya 2026.",
    highlights: [
      "oscodeiiitdwd.vercel.app & avinya-26-flame.vercel.app deployed live.",
      "Q-FIS FinForge modular DAG AI framework & RAG pipeline.",
    ],
    verified: true,
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-genai-linkedin",
    indexLabel: "01",
    title: "Generative AI",
    issuer: "LinkedIn Learning Community",
    category: "AI & ML",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Generative AI", "LLMs", "Applied AI"],
    verified: false,
  },
  {
    id: "cert-flutter-udemy",
    indexLabel: "02",
    title: "Flutter Course Completion",
    issuer: "Udemy",
    category: "Software Engineering",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Flutter", "Dart", "Mobile UI", "State Management"],
    verified: false,
  },
  {
    id: "cert-genai-google",
    indexLabel: "03",
    title: "Generative AI",
    issuer: "Google",
    category: "AI & ML",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Generative AI", "Foundation Models", "Responsible AI"],
    verified: false,
  },
  {
    id: "cert-prompt-eng-udemy",
    indexLabel: "04",
    title: "Prompt Engineering",
    issuer: "Udemy",
    category: "AI & ML",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Prompt Engineering", "Structured Outputs", "LLM Workflows"],
    verified: false,
  },
  {
    id: "cert-uiux-bits",
    indexLabel: "05",
    title: "UI/UX Mastery Bootcamp",
    issuer: "BITS Pilani",
    category: "Software Engineering",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["UI/UX Design", "Design Systems", "Prototyping"],
    verified: false,
  },
  {
    id: "cert-anveshan-iitg-masai",
    indexLabel: "06",
    title: "Anveshan Hackathon",
    issuer: "IIT Guwahati × Masai",
    category: "Algorithms & CS",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Hackathon Engineering", "Rapid Prototyping", "Problem Solving"],
    verified: false,
  },
  {
    id: "cert-tech-odyssey-iiitdwd",
    indexLabel: "07",
    title: "Tech-Odyssey",
    issuer: "IIIT Dharwad",
    category: "Algorithms & CS",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Competitive Tech", "Engineering", "IIIT Dharwad"],
    verified: false,
  },
  {
    id: "cert-app-engine-google",
    indexLabel: "08",
    title: "App Engine",
    issuer: "Google",
    category: "Cloud & Systems",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Google Cloud", "App Engine", "Cloud Deployment"],
    verified: false,
  },
  {
    id: "cert-python-hackerrank",
    indexLabel: "09",
    title: "Python Programming",
    issuer: "HackerRank",
    category: "Algorithms & CS",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["Python", "Data Structures", "Problem Solving"],
    verified: false,
  },
  {
    id: "cert-rag-scaler",
    indexLabel: "10",
    title: "Designing Scalable RAG Pipelines",
    issuer: "Scaler",
    category: "AI & ML",
    issuedDate: undefined,
    credentialId: undefined,
    credentialUrl: undefined,
    skills: ["RAG", "Vector Retrieval", "Scalable AI Systems"],
    verified: false,
  },
];
