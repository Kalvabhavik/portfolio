"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Lock,
  ScanFace,
  ShieldAlert,
  Smartphone,
  XCircle,
} from "lucide-react";

type ScenarioId = "near-verified" | "far-flagged" | "spoof-rejected";

interface RuleStep {
  num: string;
  name: string;
  threshold: string;
  purpose: string;
  outcomes: Record<
    ScenarioId,
    { status: "PASS" | "FLAG" | "REJECT" | "SKIP"; note: string }
  >;
}

const SCENARIOS: Record<
  ScenarioId,
  { label: string; badge: string; summary: string }
> = {
  "near-verified": {
    label: "<= 3m Front-Row Sweep",
    badge: "VERIFIED (20% in benchmark)",
    summary:
      "Student <=3m from lecturer stage: gyro >=150deg, ArcFace cosine >=0.72, lecturer IPD >=30px, unique dHash -> Auto-Verified & raw frames purged.",
  },
  "far-flagged": {
    label: ">= 6m Back-Row Sweep",
    badge: "FLAGGED (80% in benchmark)",
    summary:
      "Student >=6m away: front-camera wide lens yields lecturer IPD <30px. Rather than false-rejecting (0% false reject), system flags a 7-day keyframe filmstrip for lecturer review.",
  },
  "spoof-rejected": {
    label: "dHash Replay / Proxy Attempt",
    badge: "REJECTED (Spoof Blocked)",
    summary:
      "Reused photo/video sweep fails dHash perceptual Hamming distance or insufficient monotonic gyro rotation -> Rejected & logged.",
  },
};

const RULES: RuleStep[] = [
  {
    num: "R1",
    name: "Auth & Time Window",
    threshold: "Valid JWT · Active Session",
    purpose: "Verifies Supabase Auth token and active classroom attendance window.",
    outcomes: {
      "near-verified": { status: "PASS", note: "Valid student JWT inside 90s window" },
      "far-flagged": { status: "PASS", note: "Valid student JWT inside 90s window" },
      "spoof-rejected": { status: "PASS", note: "Valid student JWT inside 90s window" },
    },
  },
  {
    num: "R2",
    name: "Limits & Idempotency",
    threshold: "1 Verified / Session · Retry Cap",
    purpose: "Prevents duplicate submissions and rate-limit abuse per session.",
    outcomes: {
      "near-verified": { status: "PASS", note: "First attempt for session_id" },
      "far-flagged": { status: "PASS", note: "First attempt for session_id" },
      "spoof-rejected": { status: "PASS", note: "Within retry quota" },
    },
  },
  {
    num: "R3",
    name: "Blur & Luminance",
    threshold: "Laplacian Var & Luma Bounds",
    purpose: "Filters motion-blurred or pitch-dark frames prior to face inference.",
    outcomes: {
      "near-verified": { status: "PASS", note: "Sharp keyframes, balanced luma" },
      "far-flagged": { status: "PASS", note: "Sharp keyframes, balanced luma" },
      "spoof-rejected": { status: "PASS", note: "Re-recorded screen passes focus check" },
    },
  },
  {
    num: "R4",
    name: "Gyro Sweep Span",
    threshold: "Monotonic >= 150° · >= 12 Frames",
    purpose: "Correlates camera keyframes with sensors_plus gyroscope azimuth delta.",
    outcomes: {
      "near-verified": { status: "PASS", note: "174° monotonic sweep across 16 frames" },
      "far-flagged": { status: "PASS", note: "168° monotonic sweep across 15 frames" },
      "spoof-rejected": { status: "PASS", note: "Phone rotated in front of static monitor" },
    },
  },
  {
    num: "R5",
    name: "ArcFace Self Match",
    threshold: "Cosine >= 0.72 Pass · 0.50–0.71 Flag",
    purpose: "Compares YuNet-cropped 512-d ArcFace embedding vs Fernet-decrypted template.",
    outcomes: {
      "near-verified": { status: "PASS", note: "Cosine similarity 0.81 (>= 0.72)" },
      "far-flagged": { status: "PASS", note: "Cosine similarity 0.78 (>= 0.72)" },
      "spoof-rejected": { status: "PASS", note: "Self face matched 0.74" },
    },
  },
  {
    num: "R6",
    name: "Neighbour Presence",
    threshold: "Mid-Sweep Classmate Faces",
    purpose: "Confirms adjacent seated classmates appear along the continuous room arc.",
    outcomes: {
      "near-verified": { status: "PASS", note: "2 neighbouring faces detected mid-arc" },
      "far-flagged": { status: "PASS", note: "3 neighbouring faces detected mid-arc" },
      "spoof-rejected": { status: "PASS", note: "Old gallery photo contains neighbours" },
    },
  },
  {
    num: "R7",
    name: "Lecturer IPD",
    threshold: "Inter-Pupillary Dist >= 30px",
    purpose: "Ensures the stage lecturer's face is resolved cleanly at classroom scale.",
    outcomes: {
      "near-verified": { status: "PASS", note: "Lecturer IPD 34px (>= 30px)" },
      "far-flagged": {
        status: "FLAG",
        note: "Lecturer IPD 14px (< 30px at >=6m) -> routed to review queue",
      },
      "spoof-rejected": { status: "PASS", note: "Stage lecturer detected in frame" },
    },
  },
  {
    num: "R8",
    name: "dHash Anti-Spoof",
    threshold: "Perceptual Hamming Distance Gate",
    purpose: "Detects duplicate or replayed sweep media across students and attempts.",
    outcomes: {
      "near-verified": { status: "PASS", note: "Unique perceptual dHash signature" },
      "far-flagged": { status: "PASS", note: "Unique perceptual dHash signature" },
      "spoof-rejected": {
        status: "REJECT",
        note: "dHash Hamming distance <= threshold (replayed media)",
      },
    },
  },
  {
    num: "R9",
    name: "Decision & Purge",
    threshold: "VERIFIED / FLAGGED / REJECTED",
    purpose: "Commits verdict, purges raw frames (or keeps 7-day filmstrip if FLAGGED), updates WS.",
    outcomes: {
      "near-verified": {
        status: "PASS",
        note: "VERIFIED · Raw frames purged immediately",
      },
      "far-flagged": {
        status: "FLAG",
        note: "FLAGGED · 7-day keyframe filmstrip queued for lecturer",
      },
      "spoof-rejected": {
        status: "REJECT",
        note: "REJECTED · Fraud signal recorded & raw frames purged",
      },
    },
  },
];

function statusStyle(status: "PASS" | "FLAG" | "REJECT" | "SKIP") {
  switch (status) {
    case "PASS":
      return "border-lime/50 bg-lime/15 text-ink";
    case "FLAG":
      return "border-cyan/50 bg-cyan/15 text-cyan";
    case "REJECT":
      return "border-pink/50 bg-pink/15 text-pink";
    default:
      return "border-border bg-card text-muted";
  }
}

export function AttendrixPipelineDiagram() {
  const [scenario, setScenario] = useState<ScenarioId>("near-verified");
  const [selectedRuleIdx, setSelectedRuleIdx] = useState<number>(6);

  const selectedRule = RULES[selectedRuleIdx];
  const activeOutcome = selectedRule.outcomes[scenario];

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-card/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Interactive 9-Rule Server-Authoritative CV Pipeline
          </p>
          <h4 className="text-sm font-semibold text-ink">
            YuNet + ArcFace 512-d + Fernet Vault + Gyro Sweep + dHash Anti-Spoof
          </h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-cyan/35 bg-cyan/10 px-2.5 py-1 font-mono text-[11px] text-cyan">
          <ScanFace className="h-3.5 w-3.5" />
          0% False Reject Benchmark
        </span>
      </div>

      {/* Benchmark Scenario Switcher */}
      <div className="rounded-xl border border-border bg-bg-studio/60 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted">
            Inspect Classroom Scenario:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => {
              const active = id === scenario;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScenario(id)}
                  aria-pressed={active}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                    active
                      ? "border-cyan bg-cyan/20 text-ink"
                      : "border-border bg-card text-muted hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {SCENARIOS[id].label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-2.5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[11px] font-semibold text-cyan">
            {SCENARIOS[scenario].badge}
          </span>
          <span className="text-xs text-muted">{SCENARIOS[scenario].summary}</span>
        </div>
      </div>

      {/* 9 Rules Grid */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {RULES.map((rule, idx) => {
          const outcome = rule.outcomes[scenario];
          const isSelected = idx === selectedRuleIdx;

          return (
            <button
              key={rule.num}
              type="button"
              onClick={() => setSelectedRuleIdx(idx)}
              aria-pressed={isSelected}
              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? "border-cyan bg-cyan/10 ring-2 ring-cyan/25"
                  : "border-border bg-card hover:border-border-strong"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono text-[10px] font-semibold text-muted">
                  {rule.num}
                </span>
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${statusStyle(outcome.status)}`}
                >
                  {outcome.status}
                </span>
              </div>
              <span className="mt-1.5 text-xs font-bold text-ink">
                {rule.name}
              </span>
              <span className="mt-0.5 font-mono text-[10px] text-muted">
                {rule.threshold}
              </span>
            </button>
          );
        })}
      </div>

      {/* Rule Detail Panel */}
      <div className="rounded-xl border border-border bg-bg-studio/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {activeOutcome.status === "PASS" && (
              <CheckCircle2 className="h-4 w-4 text-lime" />
            )}
            {activeOutcome.status === "FLAG" && (
              <AlertCircle className="h-4 w-4 text-cyan" />
            )}
            {activeOutcome.status === "REJECT" && (
              <XCircle className="h-4 w-4 text-pink" />
            )}
            <h5 className="text-sm font-bold text-ink">
              {selectedRule.num} · {selectedRule.name}
            </h5>
          </div>
          <span className="font-mono text-[11px] text-muted">
            {selectedRule.threshold}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          {selectedRule.purpose}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs">
          <span className="font-mono text-[11px] text-muted">
            Trace ({SCENARIOS[scenario].label}):
          </span>
          <span className="font-medium text-ink">{activeOutcome.note}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-3 font-mono text-[10px] text-muted">
          <span className="inline-flex items-center gap-1">
            <Smartphone className="h-3 w-3" /> Flutter camera + sensors_plus
          </span>
          <span className="inline-flex items-center gap-1">
            <Lock className="h-3 w-3" /> Fernet AES-128-CBC Templates
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3 w-3" /> Ephemeral Purge / 7-day Filmstrip
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldAlert className="h-3 w-3" /> FakeFaceEngine in unit tests
          </span>
        </div>
      </div>
    </div>
  );
}
