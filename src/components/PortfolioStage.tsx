"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  EXPERIENCES,
  PROJECTS,
  SECTIONS,
} from "@/data/portfolio";
import type {
  Certification,
  Project,
  ProjectCategory,
  SectionId,
} from "@/types/portfolio";
import { useStudioTheme } from "@/lib/useStudioTheme";
import { PortfolioCanvas } from "@/components/three/PortfolioCanvas";
import { TopChrome } from "@/components/chrome/TopChrome";
import { BottomScrubber } from "@/components/chrome/BottomScrubber";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CraftSection } from "@/components/sections/CraftSection";
import { AiSection } from "@/components/sections/AiSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { PathSection } from "@/components/sections/PathSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CaseStudyModal } from "@/components/modals/CaseStudyModal";
import { AllProjectsModal } from "@/components/modals/AllProjectsModal";
import {
  CertificationLightbox,
  CertificationsModal,
} from "@/components/modals/CertificationsModal";
import { SkillsModal } from "@/components/modals/SkillsModal";
import { ResumeModal } from "@/components/modals/ResumeModal";
import { ContactModal } from "@/components/modals/ContactModal";

const PATH_MARKER_COLORS = EXPERIENCES.map((e) => e.markerColor);

export function PortfolioStage() {
  const [theme, handleThemeChange] = useStudioTheme();
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [sectionProgress, setSectionProgress] = useState(0);
  const [globalProgress, setGlobalProgress] = useState(0);

  const [activeCraftIndex, setActiveCraftIndex] = useState(0);
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const [activePathIndex, setActivePathIndex] = useState(0);
  const [lastClickedKey, setLastClickedKey] = useState<string | null>(null);

  // Modals & Drawers
  const [menuOpen, setMenuOpen] = useState(false);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(
    null
  );
  const [allProjectsOpen, setAllProjectsOpen] = useState(false);
  const [allProjectsCategory, setAllProjectsCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [certificationsOpen, setCertificationsOpen] = useState(false);
  const [selectedCertification, setSelectedCertification] =
    useState<Certification | null>(null);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const lastSyncedWorkScrollIdx = useRef(0);
  const lastSyncedPathScrollIdx = useRef(0);

  // Scroll progress & active section observer (rAF throttled)
  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      );
      setGlobalProgress(Math.max(0, Math.min(1, scrollY / maxScroll)));

      const focusLine = scrollY + vh * 0.35;
      let currentId: SectionId = "hero";
      let currentEl: HTMLElement | null = null;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (focusLine >= el.offsetTop) {
          currentId = sec.id;
          currentEl = el;
        }
      }

      setActiveSection(currentId);

      if (currentEl) {
        const travel = Math.max(1, currentEl.offsetHeight - vh);
        const raw = (scrollY - currentEl.offsetTop) / travel;
        const clamped = Math.max(0, Math.min(1, raw));
        setSectionProgress(clamped);

        if (currentId === "work" && window.innerWidth >= 1024) {
          const maxIdx = Math.max(1, PROJECTS.length - 1);
          const scrollIdx = Math.min(
            maxIdx,
            Math.max(0, Math.round(clamped * maxIdx))
          );
          if (scrollIdx !== lastSyncedWorkScrollIdx.current) {
            lastSyncedWorkScrollIdx.current = scrollIdx;
            setActiveWorkIndex(scrollIdx);
          }
        }

        if (currentId === "path") {
          const maxIdx = Math.max(1, EXPERIENCES.length - 1);
          const scrollIdx = Math.round(clamped * maxIdx);
          if (scrollIdx !== lastSyncedPathScrollIdx.current) {
            lastSyncedPathScrollIdx.current = scrollIdx;
            setActivePathIndex(scrollIdx);
          }
        }
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Global Escape key closes top-most modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (selectedCertification) {
        setSelectedCertification(null);
      } else if (caseStudyProject) {
        setCaseStudyProject(null);
      } else if (allProjectsOpen) {
        setAllProjectsOpen(false);
      } else if (certificationsOpen) {
        setCertificationsOpen(false);
      } else if (skillsOpen) {
        setSkillsOpen(false);
      } else if (resumeOpen) {
        setResumeOpen(false);
      } else if (contactOpen) {
        setContactOpen(false);
      } else if (menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    allProjectsOpen,
    caseStudyProject,
    certificationsOpen,
    contactOpen,
    menuOpen,
    resumeOpen,
    selectedCertification,
    skillsOpen,
  ]);

  const navigateToSection = useCallback((sectionId: SectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleScrubProgress = useCallback((progress: number) => {
    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    window.scrollTo({
      top: progress * maxScroll,
      behavior: "auto",
    });
  }, []);

  const handleSelectWorkIndex = useCallback((index: number) => {
    const safeIdx =
      ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    lastSyncedWorkScrollIdx.current = safeIdx;
    setActiveWorkIndex(safeIdx);

    if (window.innerWidth >= 1024) {
      const workEl = document.getElementById("work");
      if (workEl) {
        const vh = window.innerHeight || 1;
        const travel = Math.max(0, workEl.offsetHeight - vh);
        const maxIdx = Math.max(1, PROJECTS.length - 1);
        const targetY = workEl.offsetTop + (safeIdx / maxIdx) * travel;
        if (Math.abs(window.scrollY - targetY) > 12) {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
      }
    }
  }, []);

  const handleSelectPathIndex = useCallback((index: number) => {
    const clampedIdx = Math.max(0, Math.min(EXPERIENCES.length - 1, index));
    lastSyncedPathScrollIdx.current = clampedIdx;
    setActivePathIndex(clampedIdx);

    // Smoothly align scroll within Path section when clicking milestone controls
    const pathEl = document.getElementById("path");
    if (pathEl) {
      const vh = window.innerHeight || 1;
      const travel = Math.max(0, pathEl.offsetHeight - vh);
      const maxIdx = Math.max(1, EXPERIENCES.length - 1);
      const targetY = pathEl.offsetTop + (clampedIdx / maxIdx) * travel;
      if (Math.abs(window.scrollY - targetY) > 12) {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  }, []);

  const handleOpenAllProjects = useCallback(
    (initialCategory: "All" | "Mobile & Flutter" = "All") => {
      setAllProjectsCategory(initialCategory);
      setAllProjectsOpen(true);
    },
    []
  );

  const handleHeroKeyClick = useCallback((letter: string) => {
    setLastClickedKey(letter);
  }, []);

  const activeWorkProject =
    PROJECTS[
      ((activeWorkIndex % PROJECTS.length) + PROJECTS.length) % PROJECTS.length
    ];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {/* 1. Background Watermarks Layer (sits behind transparent 3D Canvas) */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden px-4 sm:px-10"
      >
        {activeSection === "craft" && (
          <p className="select-none text-center text-5xl font-extrabold tracking-[-0.04em] leading-[0.95] text-[var(--watermark)] sm:text-8xl lg:pr-[24rem] lg:text-[7.5rem]">
            Three crafts,
            <br />
            one workflow.
          </p>
        )}

        {activeSection === "ai" && (
          <p className="select-none text-center text-5xl font-extrabold tracking-[-0.04em] leading-[0.95] text-[var(--watermark)] sm:text-8xl lg:pr-[24rem] lg:text-[7.5rem]">
            Fourth craft:
            <br />
            AI systems.
          </p>
        )}

        {activeSection === "work" && (
          <div className="mx-auto flex w-full max-w-[1440px] items-center">
            <span className="work-index-outline text-[12rem] font-extrabold leading-none tracking-[-0.05em] sm:text-[18rem] lg:text-[22rem]">
              {activeWorkProject.indexLabel}
            </span>
          </div>
        )}

        {activeSection === "contact" && (
          <div className="mx-auto hidden h-full w-full max-w-[1440px] items-start justify-end pt-24 xl:pt-28 lg:flex">
            <p className="mr-8 select-none text-[7.5rem] xl:text-[8.5rem] font-extrabold tracking-[-0.04em] leading-none text-violet">
              Say hi.
            </p>
          </div>
        )}
      </div>

      {/* 2. Fixed Interactive 3D Studio Stage */}
      <div className="no-print fixed inset-0 z-[1]">
        <PortfolioCanvas
          activeSection={activeSection}
          sectionProgress={sectionProgress}
          theme={theme}
          activeCraftIndex={activeCraftIndex}
          activePillarIndex={activePillarIndex}
          activeWorkIndex={activeWorkIndex}
          activePathIndex={activePathIndex}
          pathMarkers={PATH_MARKER_COLORS}
          onSelectPathIndex={handleSelectPathIndex}
          onHeroKeyClick={handleHeroKeyClick}
        />
      </div>

      {/* 3. Fixed Top Chrome & Menu Overlay */}
      <TopChrome
        activeSection={activeSection}
        theme={theme}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onThemeChange={handleThemeChange}
        onNavigateSection={navigateToSection}
        onOpenAllProjects={handleOpenAllProjects}
        onOpenCredentials={() => setCertificationsOpen(true)}
        onOpenSkills={() => setSkillsOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* 4. Scrollable 7-Chapter Stage (pointer-events-none lets 3D clicks/drags pass through) */}
      <main className="no-print relative z-10 pointer-events-none">
        <HeroSection
          sectionProgress={activeSection === "hero" ? sectionProgress : 0}
          lastClickedKey={lastClickedKey}
          onExploreWork={() => navigateToSection("work")}
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />

        <AboutSection
          onOpenResume={() => setResumeOpen(true)}
          onOpenCredentials={() => setCertificationsOpen(true)}
        />

        <CraftSection
          activeCraftIndex={activeCraftIndex}
          onSelectCraft={setActiveCraftIndex}
          onOpenSkillMatrix={() => setSkillsOpen(true)}
        />

        <AiSection
          activePillarIndex={activePillarIndex}
          onSelectPillar={setActivePillarIndex}
        />

        <WorkSection
          activeWorkIndex={activeWorkIndex}
          onSelectWork={handleSelectWorkIndex}
          onOpenCaseStudy={(project) => setCaseStudyProject(project)}
          onOpenAllProjects={handleOpenAllProjects}
        />

        <PathSection
          activePathIndex={activePathIndex}
          onSelectPathIndex={handleSelectPathIndex}
          onSelectCertification={(cert) => setSelectedCertification(cert)}
        />

        <ContactSection onOpenContact={() => setContactOpen(true)} />
      </main>

      {/* 5. Fixed Bottom Timeline Scrubber */}
      <BottomScrubber
        activeSection={activeSection}
        globalProgress={globalProgress}
        theme={theme}
        onThemeChange={handleThemeChange}
        onNavigateSection={navigateToSection}
        onScrubProgress={handleScrubProgress}
      />

      {/* 6. Modals & Drawers */}
      <CaseStudyModal
        project={caseStudyProject}
        onClose={() => setCaseStudyProject(null)}
      />

      <AllProjectsModal
        key={allProjectsCategory}
        open={allProjectsOpen}
        initialCategory={allProjectsCategory}
        onClose={() => setAllProjectsOpen(false)}
        onSelectProject={(project) => {
          setAllProjectsOpen(false);
          setCaseStudyProject(project);
        }}
      />

      <CertificationsModal
        open={certificationsOpen}
        onClose={() => setCertificationsOpen(false)}
        onSelectCertification={(cert) => setSelectedCertification(cert)}
      />

      <CertificationLightbox
        certification={selectedCertification}
        onClose={() => setSelectedCertification(null)}
      />

      <SkillsModal open={skillsOpen} onClose={() => setSkillsOpen(false)} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
