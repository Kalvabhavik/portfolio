"use client";

import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import type { ArchitectureNode, Project } from "@/types/portfolio";
import { AgenticWorkflowDiagram } from "./AgenticWorkflowDiagram";
import { AttendrixPipelineDiagram } from "./AttendrixPipelineDiagram";
import { LLMAdaptationPipeline } from "./LLMAdaptationPipeline";
import { TeamVaultArchitecture } from "./TeamVaultArchitecture";

interface ProjectDiagramSwitchProps {
  project: Project;
}

const LAYER_BADGE: Record<ArchitectureNode["layer"], string> = {
  client: "border-cyan/40 bg-cyan/10 text-cyan",
  gateway: "border-violet/40 bg-violet-soft text-violet",
  compute: "border-lime/50 bg-lime/15 text-ink",
  ai: "border-violet/40 bg-violet-soft text-violet",
  data: "border-pink/40 bg-pink/10 text-pink",
  security: "border-cyan/40 bg-cyan/10 text-cyan",
};

function GenericArchitectureDiagram({ project }: { project: Project }) {
  const { architecture } = project;
  const [selectedId, setSelectedId] = useState<string>(
    architecture.nodes[0]?.id ?? ""
  );

  const selectedNode =
    architecture.nodes.find((node) => node.id === selectedId) ??
    architecture.nodes[0];

  const outgoing = architecture.edges.filter(
    (edge) => edge.from === selectedNode?.id
  );
  const incoming = architecture.edges.filter(
    (edge) => edge.to === selectedNode?.id
  );

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Interactive Architecture Blueprint
          </p>
          <h4 className="text-sm font-semibold text-ink">
            {architecture.summary}
          </h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-pill px-2.5 py-1 font-mono text-[11px] text-muted">
          <Layers className="h-3 w-3" />
          {architecture.nodes.length} Components
        </span>
      </div>

      {/* Interactive Nodes */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {architecture.nodes.map((node) => {
          const isSelected = node.id === selectedNode?.id;
          const isConnected =
            outgoing.some((e) => e.to === node.id) ||
            incoming.some((e) => e.from === node.id);

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isSelected}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? "border-violet bg-violet-soft/60 ring-2 ring-violet/25"
                  : isConnected
                    ? "border-border-strong bg-surface-hover"
                    : "border-border bg-card hover:border-border-strong"
              }`}
            >
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${LAYER_BADGE[node.layer]}`}
              >
                {node.layer}
              </span>
              <span className="mt-2 text-xs font-bold text-ink">
                {node.label}
              </span>
              <span className="mt-0.5 text-[11px] text-muted">{node.role}</span>
              {node.tech && (
                <span className="mt-1.5 font-mono text-[10px] text-violet">
                  {node.tech}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Node & Edges Inspector */}
      {selectedNode && (
        <div className="rounded-xl border border-border bg-bg-studio/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-violet">
                [{selectedNode.layer}]
              </span>
              <h5 className="text-sm font-bold text-ink">
                {selectedNode.label}
              </h5>
            </div>
            {selectedNode.tech && (
              <span className="font-mono text-[11px] text-muted">
                {selectedNode.tech}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs text-muted">{selectedNode.role}</p>

          {(incoming.length > 0 || outgoing.length > 0) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {incoming.map((edge) => (
                <button
                  key={`${edge.from}-${edge.to}`}
                  type="button"
                  onClick={() => setSelectedId(edge.from)}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 font-mono text-[10px] text-muted hover:border-violet hover:text-ink"
                >
                  <span>
                    {architecture.nodes.find((n) => n.id === edge.from)?.label ??
                      edge.from}
                  </span>
                  <ArrowRight className="h-3 w-3" />
                  <span className="text-violet">{edge.label ?? "feeds"}</span>
                </button>
              ))}
              {outgoing.map((edge) => (
                <button
                  key={`${edge.from}-${edge.to}`}
                  type="button"
                  onClick={() => setSelectedId(edge.to)}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 font-mono text-[10px] text-ink hover:border-violet"
                >
                  <span className="text-violet">{edge.label ?? "->"}</span>
                  <ArrowRight className="h-3 w-3" />
                  <span>
                    {architecture.nodes.find((n) => n.id === edge.to)?.label ??
                      edge.to}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Data Flow Steps */}
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {architecture.dataFlow.map((step, index) => (
          <li
            key={step}
            className="flex items-start gap-2.5 rounded-xl border border-border bg-bg-studio/40 px-3 py-2.5 text-xs text-muted"
          >
            <span className="font-mono text-[11px] font-semibold text-violet">
              0{index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectDiagramSwitch({ project }: ProjectDiagramSwitchProps) {
  switch (project.slug) {
    case "teamvault":
      return <TeamVaultArchitecture />;
    case "llm-adaptation-lab":
      return <LLMAdaptationPipeline />;
    case "agentic-ai-system":
      return <AgenticWorkflowDiagram />;
    case "attendrix":
      return <AttendrixPipelineDiagram />;
    default:
      return <GenericArchitectureDiagram project={project} />;
  }
}
