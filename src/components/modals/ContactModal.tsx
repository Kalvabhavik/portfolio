"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FolderGit2, Mail, MapPin, X } from "lucide-react";
import { PROFILE_CONFIG } from "@/data/portfolio";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Kalva Bhavik"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="studio-card w-full max-w-lg rounded-3xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="section-kicker">( DIRECT CONTACT )</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
              Let&apos;s build something.
            </h2>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
              <MapPin className="h-3 w-3 text-violet" />
              {PROFILE_CONFIG.location}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact drawer"
            className="studio-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:border-border-strong cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Open for collaboration */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Available For
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PROFILE_CONFIG.availableFor.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-bg-studio/80 px-3 py-1 font-mono text-[10px] text-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Direct Email + One-click Copy */}
        <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Direct Email
          </p>
          <p className="font-mono text-sm sm:text-base font-semibold text-ink-strong break-all">
            {PROFILE_CONFIG.email}
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-xs font-bold text-lime-ink transition-transform hover:scale-[1.02]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Open Mail Client</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="studio-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-medium text-ink hover:border-border-strong cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-violet" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* GitHub & LinkedIn */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={PROFILE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-xs font-semibold text-ink hover:border-violet transition-colors"
          >
            <span className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-violet" />
              GitHub (@{PROFILE_CONFIG.githubHandle})
            </span>
            <ArrowUpRight className="h-4 w-4 text-muted" />
          </a>

          <a
            href={PROFILE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-xs font-semibold text-ink hover:border-violet transition-colors"
          >
            <span>LinkedIn Profile</span>
            <ArrowUpRight className="h-4 w-4 text-muted" />
          </a>
        </div>
      </div>
    </div>
  );
}
