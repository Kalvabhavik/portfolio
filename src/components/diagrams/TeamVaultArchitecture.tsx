"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FileKey2,
  Globe,
  Lock,
  Network,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from "lucide-react";

interface VaultNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "Client" | "Gateway" | "AuthZ & API" | "Retrieval" | "Storage" | "Interop";
  accent: "cyan" | "violet" | "lime" | "pink";
  summary: string;
  specs: string[];
  connectsTo: string[];
}

const VAULT_NODES: VaultNode[] = [
  {
    id: "nextjs",
    label: "Next.js 15 UI",
    sublabel: "React 19 · App Router",
    layer: "Client",
    accent: "cyan",
    summary:
      "Multi-theme workspace (Soft Stone, Midnight Dark, Warm Paper) with /chat SSE client, Web Speech voice mic, [1] citation drawer, Innovation Feed, and Approvals Inbox.",
    specs: [
      "Copy-on-Adopt ('Save to Vector DB') across teams",
      "Real-time SSE token & citation streaming",
      "Locked-doc discovery card with inline Request Access CTA",
    ],
    connectsTo: ["nginx"],
  },
  {
    id: "nginx",
    label: "Nginx 1.27 SSE",
    sublabel: "Unbuffered Reverse Proxy",
    layer: "Gateway",
    accent: "cyan",
    summary:
      "Terminates HTTP and disables proxy buffering so Server-Sent Events stream token-by-token without stalling behind gateway buffers.",
    specs: [
      "proxy_buffering off for /api/chat/stream",
      "Routes API traffic to 4 Uvicorn workers",
      "Separates /mcp Streamable HTTP transport",
    ],
    connectsTo: ["fastapi"],
  },
  {
    id: "fastapi",
    label: "FastAPI + OpenFGA PEP",
    sublabel: "Zanzibar ReBAC · 4 Workers",
    layer: "AuthZ & API",
    accent: "violet",
    summary:
      "Code-level Policy Enforcement Point (pep.py) queries OpenFGA 1.8.4 (with 15s Redis PEP cache) to resolve allowed_doc_ids deterministically before any vector, graph, or LLM call.",
    specs: [
      "Pre-retrieval doc_id IN allowed_doc_ids filter",
      "3 visibility tiers: public, private (discoverable), private (hidden)",
      "LiteLLM routing: Llama 3.1 8B (CRAG) & Llama 3.3 70B (synthesis)",
    ],
    connectsTo: ["qdrant", "neo4j", "postgres", "redis"],
  },
  {
    id: "qdrant",
    label: "Qdrant Hybrid",
    sublabel: "v1.12.5 · Dense + BM25 RRF",
    layer: "Retrieval",
    accent: "lime",
    summary:
      "Executes Reciprocal Rank Fusion over 1536-d dense embeddings and bm25_sparse vectors strictly scoped by the PEP-authorized doc_id payload filter.",
    specs: [
      "1536-dim dense + bm25_sparse RRF fusion",
      "Cross-Encoder reranking + CRAG relevance grading",
      "Zero-leakage: unauthorized chunks never enter LLM context",
    ],
    connectsTo: [],
  },
  {
    id: "neo4j",
    label: "Neo4j GraphRAG",
    sublabel: "5.26 + APOC · RELATES_TO",
    layer: "Retrieval",
    accent: "lime",
    summary:
      "Traverses entity relationships (RELATES_TO) extracted during ingestion, filtered against allowed_doc_ids so graph hops cannot bridge into restricted documents.",
    specs: [
      "APOC-backed multi-hop entity & concept retrieval",
      "Document-scoped Cypher authorization predicate",
      "Merged with Qdrant results before citation synthesis",
    ],
    connectsTo: [],
  },
  {
    id: "postgres",
    label: "PostgreSQL + PgBouncer",
    sublabel: "PG 16 · 500 -> 40 Pooling",
    layer: "Storage",
    accent: "pink",
    summary:
      "Stores users, document metadata, transactional outbox events, access requests, and TTL approval records behind PgBouncer transaction pooling, paired with MinIO S3 blobs.",
    specs: [
      "Transactional Outbox guarantees atomic DB + index writes",
      "PgBouncer pools 500 client conns -> 40 backend conns",
      "MinIO S3 stores raw uploaded PDFs & source artifacts",
    ],
    connectsTo: ["redis"],
  },
  {
    id: "redis",
    label: "Redis Streams + DLQ",
    sublabel: "Redis 7 · Pub/Sub · Rate Limit",
    layer: "Storage",
    accent: "pink",
    summary:
      "Drives asynchronous PyMuPDF ingestion workers with exponential backoff and Dead-Letter Queue isolation, sliding-window rate limits, 15s PEP caching, and SSE approval notifications.",
    specs: [
      "Redis Streams consumer groups + DLQ retry isolation",
      "15-second PEP authorization cache",
      "Pub/Sub pushes approval grants to trigger Auto Re-Run",
    ],
    connectsTo: ["qdrant", "neo4j"],
  },
  {
    id: "mcp",
    label: "MCP 2025-03-26",
    sublabel: "Streamable HTTP + stdio",
    layer: "Interop",
    accent: "violet",
    summary:
      "Exposes 7 PEP-enforced Model Context Protocol tools via Streamable HTTP (/mcp) and a zero-dependency stdlib stdio bridge (teamvault_mcp.py) for external IDE/agent clients.",
    specs: [
      "7 PEP-enforced search, graph, and document tools",
      "Stdlib-only stdio bridge (zero third-party runtime deps)",
      "Identical OpenFGA ReBAC guarantees as web chat",
    ],
    connectsTo: ["fastapi"],
  },
];

interface RerunStep {
  step: string;
  actor: string;
  title: string;
  detail: string;
  stateBadge: string;
}

const RERUN_FLOW: RerunStep[] = [
  {
    step: "01",
    actor: "User -> FastAPI PEP",
    title: "Ask Query Hits Locked Discoverable Doc",
    detail:
      "PEP filters Qdrant & Neo4j to allowed_doc_ids. A discoverable private document matches semantically but is withheld from LLM context—zero text leaks.",
    stateBadge: "0 Chunks Leaked",
  },
  {
    step: "02",
    actor: "Next.js UI -> Outbox",
    title: "Request Access Card Issued Over SSE",
    detail:
      "Stream yields a structured locked-document card (title/scope metadata only). User submits a single-click access request with justification.",
    stateBadge: "PENDING_APPROVAL",
  },
  {
    step: "03",
    actor: "Owner -> OpenFGA",
    title: "TTL Approval Written (24h / 7d / Permanent)",
    detail:
      "Document owner approves in Approvals Inbox. FastAPI writes an OpenFGA tuple with optional expiration condition, invalidates the 15s Redis PEP cache, and publishes on Redis Pub/Sub.",
    stateBadge: "TTL TUPLE ACTIVE",
  },
  {
    step: "04",
    actor: "SSE Worker -> User",
    title: "Automatic Query Re-Run With Citations",
    detail:
      "Subscribed chat stream re-executes the original prompt automatically. Qdrant + Neo4j now retrieve the unlocked chunks and synthesize a [1]-cited answer.",
    stateBadge: "AUTO RE-RUN DONE",
  },
];

const ACCENT_MAP = {
  cyan: "border-cyan/40 bg-cyan/10 text-cyan",
  violet: "border-violet/40 bg-violet-soft text-violet",
  lime: "border-lime/50 bg-lime/15 text-ink",
  pink: "border-pink/40 bg-pink/10 text-pink",
} as const;

function nodeIcon(id: string) {
  switch (id) {
    case "nextjs":
      return Globe;
    case "nginx":
      return Network;
    case "fastapi":
      return ShieldCheck;
    case "qdrant":
    case "neo4j":
      return Cpu;
    case "postgres":
    case "redis":
      return Database;
    default:
      return Terminal;
  }
}

export function TeamVaultArchitecture() {
  const [selectedId, setSelectedId] = useState<string>("fastapi");
  const [activeRerunStep, setActiveRerunStep] = useState<number>(0);

  const selectedNode =
    VAULT_NODES.find((node) => node.id === selectedId) ?? VAULT_NODES[2];

  return (
    <div className="space-y-5">
      {/* Interactive 15-service architecture topology */}
      <div className="rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Interactive System Topology · Click Any Layer Node
            </p>
            <h4 className="text-sm font-semibold text-ink">
              15-Service Zero-Leakage RAG &amp; MCP Architecture
            </h4>
          </div>
          <span className="rounded-full border border-violet/30 bg-violet-soft px-2.5 py-1 font-mono text-[11px] text-violet">
            OpenFGA Pre-Retrieval PEP
          </span>
        </div>

        {/* Node Grid */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {VAULT_NODES.map((node) => {
            const Icon = nodeIcon(node.id);
            const isSelected = node.id === selectedNode.id;
            const isDownstream = selectedNode.connectsTo.includes(node.id);
            const isUpstream = node.connectsTo.includes(selectedNode.id);

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                  isSelected
                    ? "border-violet bg-violet-soft/60 ring-2 ring-violet/30"
                    : isDownstream || isUpstream
                      ? "border-border-strong bg-surface-hover"
                      : "border-border bg-card hover:border-border-strong"
                }`}
              >
                <div className="mb-2 flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${ACCENT_MAP[node.accent]}`}
                  >
                    <Icon className="h-3 w-3" />
                    {node.layer}
                  </span>
                  {(isDownstream || isUpstream) && !isSelected && (
                    <span className="font-mono text-[10px] text-muted">
                      {isDownstream ? "-> target" : "caller ->"}
                    </span>
                  )}
                </div>
                <span className="text-sm font-semibold text-ink">{node.label}</span>
                <span className="mt-0.5 font-mono text-[11px] text-muted">
                  {node.sublabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Node Inspector */}
        <div className="mt-4 rounded-xl border border-border bg-bg-studio/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-violet">
                [{selectedNode.layer}]
              </span>
              <h5 className="text-sm font-bold text-ink">{selectedNode.label}</h5>
              <span className="font-mono text-xs text-muted">
                · {selectedNode.sublabel}
              </span>
            </div>
            {selectedNode.connectsTo.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-muted">
                <span>Routes to:</span>
                {selectedNode.connectsTo.map((targetId) => (
                  <button
                    key={targetId}
                    type="button"
                    onClick={() => setSelectedId(targetId)}
                    className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-0.5 text-ink hover:border-violet hover:text-violet"
                  >
                    <ArrowRight className="h-3 w-3" />
                    {VAULT_NODES.find((n) => n.id === targetId)?.label ?? targetId}
                  </button>
                ))}
              </div>
            )}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            {selectedNode.summary}
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
            {selectedNode.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-1.5 rounded-lg border border-border bg-card/70 px-2.5 py-2 text-[11px] text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive Access Request -> TTL Approval -> Auto Re-Run Inspector */}
      <div className="rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileKey2 className="h-4 w-4 text-violet" />
            <h4 className="text-sm font-semibold text-ink">
              Access Request → TTL Approval → Auto Re-Run Flow Inspector
            </h4>
          </div>
          <button
            type="button"
            onClick={() =>
              setActiveRerunStep((prev) => (prev + 1) % RERUN_FLOW.length)
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-pill px-3 py-1 font-mono text-[11px] text-ink transition hover:border-violet hover:text-violet"
          >
            <RefreshCw className="h-3 w-3" />
            Step Flow ({activeRerunStep + 1}/{RERUN_FLOW.length})
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
          {RERUN_FLOW.map((item, idx) => {
            const active = idx === activeRerunStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveRerunStep(idx)}
                aria-pressed={active}
                className={`rounded-xl border p-3 text-left transition-all ${
                  active
                    ? "border-violet bg-violet-soft/60"
                    : "border-border bg-card hover:border-border-strong"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>STEP {item.step}</span>
                  <Lock className="h-3 w-3 text-violet" />
                </div>
                <p className="mt-1 text-xs font-semibold text-ink">{item.title}</p>
                <span className="mt-1.5 inline-block rounded bg-bg-studio px-1.5 py-0.5 font-mono text-[10px] text-violet">
                  {item.stateBadge}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-xl border border-border bg-bg-studio/60 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-violet">
            <span>{RERUN_FLOW[activeRerunStep].actor}</span>
            <span>·</span>
            <span>{RERUN_FLOW[activeRerunStep].stateBadge}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {RERUN_FLOW[activeRerunStep].detail}
          </p>
        </div>
      </div>
    </div>
  );
}
