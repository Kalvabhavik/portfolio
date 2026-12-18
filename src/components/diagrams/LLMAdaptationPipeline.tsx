"use client";

import { useState } from "react";
import {
  ArrowRight,
  Box,
  Cpu,
  Flame,
  Layers,
  Play,
  Scale,
} from "lucide-react";

interface PipelineStage {
  id: string;
  step: string;
  title: string;
  tool: string;
  objective: string;
  summary: string;
  details: string[];
  artifact: string;
}

const STAGES: PipelineStage[] = [
  {
    id: "base",
    step: "01",
    title: "Base Model",
    tool: "Hugging Face · PyTorch",
    objective: "Frozen Pretrained Foundation Checkpoint",
    summary:
      "Loads the pretrained instruction/foundation transformer weights as a frozen reference backbone to preserve general reasoning without catastrophic forgetting.",
    details: [
      "Tokenizer & context window alignment",
      "Frozen backbone gradients (requires_grad = False)",
      "Baseline perplexity & task benchmark snapshot",
    ],
    artifact: "Frozen Base Weights (W₀)",
  },
  {
    id: "lora",
    step: "02",
    title: "LoRA (PEFT)",
    tool: "Hugging Face PEFT",
    objective: "W = W₀ + (α / r) · B · A",
    summary:
      "Injects trainable low-rank decomposition matrices (A, B) into attention projection layers, adapting domain behavior while updating only a small fraction of parameters.",
    details: [
      "Rank-decomposed attention adapters (q_proj, v_proj, k_proj, o_proj)",
      "Supervised fine-tuning (SFT) on curated instruction pairs",
      "Swappable lightweight adapter checkpoints",
    ],
    artifact: "SFT LoRA Adapter",
  },
  {
    id: "dpo",
    step: "03",
    title: "DPO (TRL)",
    tool: "TRL DPOTrainer",
    objective: "Direct Preference Optimization",
    summary:
      "Aligns model policy directly on paired chosen vs. rejected responses relative to the frozen reference policy—eliminating separate reward-model and PPO instability.",
    details: [
      "Implicit reward margin via log-ratio over reference policy",
      "KL-regularized β penalty prevents policy collapse",
      "Evaluates win-rate shift over pre-DPO SFT baseline",
    ],
    artifact: "Aligned Teacher Policy",
  },
  {
    id: "distill",
    step: "04",
    title: "KL Distillation",
    tool: "PyTorch Soft-Label Loss",
    objective: "L = α·KL(p_T(τ) || p_S(τ)) + (1−α)·CE",
    summary:
      "Transfers the DPO-aligned teacher's temperature-scaled output probability distributions into a smaller, lower-latency student model via KL-divergence minimization.",
    details: [
      "Temperature-scaled softmax logits preserve dark knowledge",
      "Balances KL teacher-matching with ground-truth cross-entropy",
      "Compresses memory footprint for faster inference",
    ],
    artifact: "Distilled Student Checkpoint",
  },
  {
    id: "serve",
    step: "05",
    title: "Dockerized FastAPI",
    tool: "FastAPI · Docker",
    objective: "Containerized Low-Latency Inference",
    summary:
      "Packages the distilled student checkpoint and tokenizer inside a reproducible Docker image exposing typed FastAPI generation and health endpoints.",
    details: [
      "Pydantic request/response validation & generation controls",
      "Stage-by-stage evaluation & comparison metrics",
      "Portable Docker container deployment",
    ],
    artifact: "Production Inference API",
  },
];

function stageIcon(id: string) {
  switch (id) {
    case "base":
      return Layers;
    case "lora":
      return Cpu;
    case "dpo":
      return Scale;
    case "distill":
      return Flame;
    default:
      return Box;
  }
}

export function LLMAdaptationPipeline() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const current = STAGES[activeIndex];

  return (
    <div className="rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Interactive 5-Stage Adaptation Pipeline
          </p>
          <h4 className="text-sm font-semibold text-ink">
            Base Model → LoRA (PEFT) → DPO (TRL) → KL Distillation → FastAPI Docker
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % STAGES.length)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-pill px-3 py-1 font-mono text-[11px] text-ink transition hover:border-pink hover:text-pink"
        >
          <Play className="h-3 w-3" />
          Next Stage ({activeIndex + 1}/{STAGES.length})
        </button>
      </div>

      {/* 5-Stage Horizontal Flow */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {STAGES.map((stage, idx) => {
          const Icon = stageIcon(stage.id);
          const isActive = idx === activeIndex;
          const isCompleted = idx < activeIndex;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`relative flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                isActive
                  ? "border-pink bg-pink/10 ring-2 ring-pink/25"
                  : isCompleted
                    ? "border-violet/35 bg-violet-soft/30"
                    : "border-border bg-card hover:border-border-strong"
              }`}
            >
              <div className="flex w-full items-center justify-between font-mono text-[10px] text-muted">
                <span>STAGE {stage.step}</span>
                <Icon
                  className={`h-3.5 w-3.5 ${isActive ? "text-pink" : "text-muted"}`}
                />
              </div>
              <span className="mt-1.5 text-xs font-bold text-ink">
                {stage.title}
              </span>
              <span className="mt-0.5 font-mono text-[10px] text-muted">
                {stage.tool}
              </span>
              {idx < STAGES.length - 1 && (
                <ArrowRight className="mt-2 hidden h-3 w-3 text-muted sm:block" />
              )}
            </button>
          );
        })}
      </div>

      {/* Stage Deep-Dive Panel */}
      <div className="mt-4 rounded-xl border border-border bg-bg-studio/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-pink">
              Stage {current.step} · {current.tool}
            </span>
            <h5 className="text-sm font-bold text-ink">{current.title}</h5>
          </div>
          <code className="rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-ink">
            {current.objective}
          </code>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {current.summary}
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {current.details.map((detail) => (
            <div
              key={detail}
              className="rounded-lg border border-border bg-card/70 px-3 py-2 text-[11px] text-ink"
            >
              {detail}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5 font-mono text-[11px]">
          <span className="text-muted">Stage Output Artifact:</span>
          <span className="font-semibold text-pink">{current.artifact}</span>
        </div>
      </div>
    </div>
  );
}
