"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Database,
  GitBranch,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";

type DomainRoute = "DSA" | "OS" | "CN" | "AI" | "DEFAULT";

interface AgentNode {
  id: string;
  title: string;
  subtitle: string;
  kind: "entry" | "router" | "specialist" | "retrieval" | "eval" | "fallback" | "memory";
  summary: string;
  stateSnippet: string;
}

const DOMAIN_ROUTES: Record<
  DomainRoute,
  { label: string; sampleQuery: string; specialistFocus: string }
> = {
  DSA: {
    label: "DSA",
    sampleQuery: "Compare Dijkstra vs Bellman-Ford on negative cycles.",
    specialistFocus:
      "Asymptotic bounds, invariant proofs, C++ STL patterns & edge-case walkthroughs.",
  },
  OS: {
    label: "OS",
    sampleQuery: "Why does priority inversion happen in mutex locks?",
    specialistFocus:
      "Kernel scheduling, virtual memory paging, synchronization primitives & deadlocks.",
  },
  CN: {
    label: "CN",
    sampleQuery: "Explain TCP congestion window slow start vs AIMD.",
    specialistFocus:
      "L2–L7 protocol mechanics, packet headers, congestion control & DNS/TLS flows.",
  },
  AI: {
    label: "AI",
    sampleQuery: "How does Pre-LayerNorm stabilize deep Transformer training?",
    specialistFocus:
      "Neural architectures, attention scaling, RAG grounding & optimization dynamics.",
  },
  DEFAULT: {
    label: "DEFAULT",
    sampleQuery: "Summarize how to structure a clean REST API error format.",
    specialistFocus:
      "General software engineering guidance with fallback clarification prompts.",
  },
};

const AGENT_NODES: AgentNode[] = [
  {
    id: "query",
    title: "1. Query Ingress",
    subtitle: "NiceGUI · Thread State",
    kind: "entry",
    summary:
      "Accepts user prompt alongside a persistent thread_id and loads prior conversational state from SQLite checkpoints before graph execution begins.",
    stateSnippet: 'GraphState = { query, thread_id, messages, route: None }',
  },
  {
    id: "router",
    title: "2. Structured Router",
    subtitle: "Intent Classifier Node",
    kind: "router",
    summary:
      "Calls Groq openai/gpt-oss-120b with structured-output classification to dispatch queries via conditional StateGraph edges instead of a monolithic prompt.",
    stateSnippet: 'add_conditional_edges("router", route_decision, {...})',
  },
  {
    id: "specialists",
    title: "3. Domain Specialists",
    subtitle: "DSA · OS · CN · AI · DEFAULT",
    kind: "specialist",
    summary:
      "Executes the selected domain specialist node with tailored reasoning instructions, followed by a downstream Resources node for structured study follow-ups.",
    stateSnippet: 'category_node(state) -> {"answer": ..., "resources": [...]}',
  },
  {
    id: "retrieval",
    title: "4. Tool / RAG Retrieval",
    subtitle: "BM25 · Evidence Spans",
    kind: "retrieval",
    summary:
      "Gathers domain evidence and tool context (such as in-process BM25 coverage checks seen in local triage architectures) so claims remain grounded.",
    stateSnippet: 'retrieved_docs -> coverage_check("document is silent" gate)',
  },
  {
    id: "eval",
    title: "5. Citation & Self-Eval",
    subtitle: "Grounding & Policy Check",
    kind: "eval",
    summary:
      "Verifies citations, checks whether evidence covers the question, and enforces safety/policy rules before exposing final output to the user.",
    stateSnippet: 'if grounded and compliant: emit_cited_answer()',
  },
  {
    id: "retry",
    title: "6. Retry / HITL Escalation",
    subtitle: "Bounded Fallback Loop",
    kind: "fallback",
    summary:
      "Routes low-confidence, malformed, or policy-sensitive queries through a bounded retry loop or flags human-in-the-loop (HITL) escalation rather than hallucinating.",
    stateSnippet: 'retry_count < max_retries ? re_route() : escalate_hitl()',
  },
  {
    id: "sqlite",
    title: "7. SqliteSaver Memory",
    subtitle: "checkpoints.db Persistence",
    kind: "memory",
    summary:
      "Persists full StateGraph snapshots per thread_id to checkpoints.db so multi-turn conversations survive process restarts and can be resumed deterministically.",
    stateSnippet: 'SqliteSaver.from_conn_string("checkpoints.db")',
  },
];

function nodeIcon(kind: AgentNode["kind"]) {
  switch (kind) {
    case "entry":
      return MessageSquare;
    case "router":
      return GitBranch;
    case "specialist":
      return Bot;
    case "retrieval":
      return Database;
    case "eval":
      return ShieldAlert;
    case "fallback":
      return RotateCcw;
    default:
      return Database;
  }
}

export function AgenticWorkflowDiagram() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("router");
  const [activeRoute, setActiveRoute] = useState<DomainRoute>("DSA");

  const activeNode =
    AGENT_NODES.find((n) => n.id === selectedNodeId) ?? AGENT_NODES[1];
  const routeInfo = DOMAIN_ROUTES[activeRoute];

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Interactive LangGraph StateGraph Workflow
          </p>
          <h4 className="text-sm font-semibold text-ink">
            Query → Structured Router → Domain Specialists → Tool/RAG → Self-Eval → Retry/HITL → SqliteSaver
          </h4>
        </div>
        <span className="rounded-full border border-violet/30 bg-violet-soft px-2.5 py-1 font-mono text-[11px] text-violet">
          checkpoints.db
        </span>
      </div>

      {/* Domain Route Simulator */}
      <div className="rounded-xl border border-border bg-bg-studio/60 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted">
            Simulate Conditional Edge Route:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(DOMAIN_ROUTES) as DomainRoute[]).map((route) => {
              const active = route === activeRoute;
              return (
                <button
                  key={route}
                  type="button"
                  onClick={() => {
                    setActiveRoute(route);
                    setSelectedNodeId("specialists");
                  }}
                  aria-pressed={active}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    active
                      ? "border-violet bg-violet text-white"
                      : "border-border bg-card text-ink hover:border-violet/60"
                  }`}
                >
                  {route}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-2.5 flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[11px] text-ink">
            &ldquo;{routeInfo.sampleQuery}&rdquo;
          </span>
          <span className="text-[11px] text-muted">
            {routeInfo.specialistFocus}
          </span>
        </div>
      </div>

      {/* 7-Node Graph Grid */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {AGENT_NODES.map((node, idx) => {
          const Icon = nodeIcon(node.kind);
          const isSelected = node.id === activeNode.id;
          const isRetry = node.kind === "fallback";

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              aria-pressed={isSelected}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? "border-violet bg-violet-soft/60 ring-2 ring-violet/25"
                  : isRetry
                    ? "border-pink/30 bg-pink/5 hover:border-pink/60"
                    : "border-border bg-card hover:border-border-strong"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Icon
                  className={`h-4 w-4 ${
                    isRetry ? "text-pink" : isSelected ? "text-violet" : "text-muted"
                  }`}
                />
                {idx < AGENT_NODES.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-muted" />
                )}
              </div>
              <span className="mt-2 text-xs font-bold text-ink">{node.title}</span>
              <span className="mt-0.5 font-mono text-[10px] text-muted">
                {node.id === "specialists"
                  ? `Active Route: ${activeRoute}`
                  : node.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Node State Inspector */}
      <div className="rounded-xl border border-border bg-bg-studio/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {activeNode.kind === "fallback" && (
              <AlertTriangle className="h-4 w-4 text-pink" />
            )}
            <h5 className="text-sm font-bold text-ink">{activeNode.title}</h5>
            <span className="font-mono text-xs text-muted">
              · {activeNode.subtitle}
            </span>
          </div>
          <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-violet">
            StateGraph Node
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {activeNode.summary}
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-card px-3 py-2 font-mono text-[11px] text-ink">
          <code>{activeNode.stateSnippet}</code>
        </pre>
      </div>
    </div>
  );
}
