"use client";

import { useState } from "react";
import { Award, ExternalLink, ShieldAlert, X } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import type { Certification } from "@/types/portfolio";

interface CertificationLightboxProps {
  certification: Certification | null;
  onClose: () => void;
}

/**
 * Lightbox / detail modal for a single credential.
 * Strictly honest: displays "Verification link configurable" when credentialUrl is undefined.
 */
export function CertificationLightbox({
  certification,
  onClose,
}: CertificationLightboxProps) {
  if (!certification) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${certification.title} credential details`}
      className="no-print fixed inset-0 z-[60] flex items-center justify-center bg-bg-sky/75 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="studio-card w-full max-w-lg rounded-3xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-soft text-violet">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet">
                Credential {certification.indexLabel} · {certification.category}
              </p>
              <h3 className="text-xl font-extrabold tracking-tight text-ink-strong">
                {certification.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close credential details"
            className="studio-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:border-border-strong cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="rounded-2xl border border-border bg-bg-studio/60 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-muted">
              Issuer
            </span>
            <span className="font-semibold text-ink-strong">
              {certification.issuer}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-muted">
              Issued Date
            </span>
            <span className="font-mono text-muted">
              {certification.issuedDate ?? "Not specified"}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-muted">
              Credential ID
            </span>
            <span className="font-mono text-muted">
              {certification.credentialId ?? "Configurable"}
            </span>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-2">
            Validated Focus Areas
          </p>
          <div className="flex flex-wrap gap-1.5">
            {certification.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-ink"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-4">
          {certification.credentialUrl ? (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-card"
            >
              <span>Verify Credential</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-bg-studio/70 px-4 py-3 text-xs text-muted">
              <ShieldAlert className="h-4 w-4 shrink-0 text-violet" />
              <span>
                Verification link configurable — issuer certificate URL is not
                attached in static portfolio metadata.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface CertificationsModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCertification: (cert: Certification) => void;
}

const CERT_CATEGORIES = [
  "All",
  "AI & ML",
  "Software Engineering",
  "Algorithms & CS",
  "Cloud & Systems",
] as const;

export function CertificationsModal({
  open,
  onClose,
  onSelectCertification,
}: CertificationsModalProps) {
  const [category, setCategory] =
    useState<(typeof CERT_CATEGORIES)[number]>("All");

  if (!open) return null;

  const filtered =
    category === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === category);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="10 Certifications gallery"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-3 sm:p-6 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="studio-card relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card-elevated px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <p className="section-kicker">( CREDENTIALS · {CERTIFICATIONS.length} RECORDS )</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
              10 Certifications &amp; Programs
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certifications modal"
            className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-border-strong cursor-pointer"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-border px-5 py-3 sm:px-8">
          {CERT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                  active
                    ? "bg-ink text-card"
                    : "border border-border bg-card text-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectCertification(cert)}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 text-left transition-all hover:border-violet hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-violet-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet">
                      {cert.indexLabel} · {cert.category}
                    </span>
                    <Award className="h-4 w-4 text-muted group-hover:text-violet transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-ink-strong">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {cert.issuer}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-bg-studio/70 px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-muted">
                  <span>
                    {cert.credentialUrl
                      ? "External link ready"
                      : "Verification link configurable"}
                  </span>
                  <span className="text-ink group-hover:text-violet">
                    Details →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
