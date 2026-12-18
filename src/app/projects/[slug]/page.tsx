import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROFILE_CONFIG, PROJECTS } from "@/data/portfolio";
import { CaseStudyContent } from "@/components/shared/CaseStudyContent";
import { ProjectDetailTopBar } from "@/components/projects/ProjectDetailTopBar";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found — ${PROFILE_CONFIG.fullName}`,
    };
  }

  return {
    title: project.title,
    description: `${project.title} by ${PROFILE_CONFIG.fullName} — ${project.tagline}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${PROFILE_CONFIG.fullName}`,
      description: project.tagline,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject =
    PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="studio-backdrop min-h-screen w-full text-ink">
      <ProjectDetailTopBar
        projectTitle={project.title}
        repoUrl={project.repoUrl}
        demoUrl={project.demoUrl}
      />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12 space-y-8">
        {/* Hero Header Card */}
        <header className="studio-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="font-bold text-violet">
              Project {project.indexLabel} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <span className="text-muted-soft">·</span>
            <span className="rounded-full bg-violet-soft px-2.5 py-0.5 font-semibold text-violet">
              {project.category}
            </span>
            <span className="rounded-full border border-border px-2.5 py-0.5 text-muted">
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink-strong">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-ink">
            {project.subtitle}
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-muted">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-bg-studio/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Case Study Body + Interactive Architecture Diagram */}
        <section className="studio-card rounded-3xl p-6 sm:p-8">
          <CaseStudyContent project={project} />
        </section>

        {/* Prev / Next Project Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="studio-card group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-violet"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                ← Previous ({prevProject.indexLabel})
              </p>
              <p className="mt-1 text-base font-bold text-ink-strong group-hover:text-violet transition-colors">
                {prevProject.title}
              </p>
            </div>
            <ArrowLeft className="h-4 w-4 text-muted group-hover:text-violet" />
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="studio-card group flex items-center justify-between rounded-2xl p-5 text-right transition-colors hover:border-violet"
          >
            <ArrowRight className="h-4 w-4 text-muted group-hover:text-violet" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Next ({nextProject.indexLabel}) →
              </p>
              <p className="mt-1 text-base font-bold text-ink-strong group-hover:text-violet transition-colors">
                {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </main>
    </div>
  );
}
