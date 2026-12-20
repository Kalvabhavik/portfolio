"use client";

import React, { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { ExperienceMarkerColor, SectionId, ThemeMode } from "@/types/portfolio";
import { KeycapMesh, type KeycapVariant } from "./KeycapMesh";
import { KalvaAvatar } from "./KalvaAvatar";

export const STAGE_X: Record<SectionId, number> = {
  hero: 0,
  about: 24,
  craft: 48,
  ai: 72,
  work: 96,
  path: 120,
  contact: 144,
};

export interface StudioStagesProps {
  activeSection: SectionId;
  theme: ThemeMode;
  heroScrollProgress?: number;
  heroScrollProgressRef?: React.MutableRefObject<number>;
  heroIsPartB?: boolean;
  activeCraftIndex: number;
  activePillarIndex: number;
  activeWorkIndex?: number;
  pathIndex: number;
  pathProgress?: number;
  pathProgressRef?: React.MutableRefObject<number | undefined>;
  pathMarkers: ExperienceMarkerColor[];
  deskRotationY?: number;
  deskRotationRef?: React.MutableRefObject<number>;
  lookOffset?: [number, number];
  lookOffsetRef?: React.MutableRefObject<[number, number]>;
  onSelectPathIndex?: (index: number) => void;
  onHeroKeyClick?: (letter: string, index: number) => void;
}

interface HeroKeySpec {
  letter: string;
  variant: KeycapVariant;
  orbitPos: [number, number, number];
  orbitRot: [number, number, number];
  orbitScale: number;
  kbPos: [number, number, number];
  bobSpeed: number;
  bobOffset: number;
}

const HERO_KEYS: HeroKeySpec[] = [
  // Row 1: K A L V A (index 0 is giant purple K)
  {
    letter: "K",
    variant: "violet",
    orbitPos: [0, 0.22, 0],
    orbitRot: [0.16, -0.18, 0.04],
    orbitScale: 2.25,
    kbPos: [-2.85, 0.54, -0.68],
    bobSpeed: 0.9,
    bobOffset: 0,
  },
  {
    letter: "A",
    variant: "cream",
    orbitPos: [-2.7, 2.05, -0.6],
    orbitRot: [-0.35, 0.45, 0.3],
    orbitScale: 0.88,
    kbPos: [-1.42, 0.54, -0.68],
    bobSpeed: 1.1,
    bobOffset: 1.1,
  },
  {
    letter: "L",
    variant: "cream",
    orbitPos: [-0.85, 3.1, -1.4],
    orbitRot: [0.4, -0.3, 0.22],
    orbitScale: 0.82,
    kbPos: [0.0, 0.54, -0.68],
    bobSpeed: 0.95,
    bobOffset: 2.2,
  },
  {
    letter: "V",
    variant: "cream",
    orbitPos: [3.2, 2.25, -0.9],
    orbitRot: [-0.28, -0.52, -0.25],
    orbitScale: 0.86,
    kbPos: [1.42, 0.54, -0.68],
    bobSpeed: 1.05,
    bobOffset: 3.1,
  },
  {
    letter: "A",
    variant: "cream",
    orbitPos: [2.75, 0.55, 0.55],
    orbitRot: [0.22, -0.45, 0.14],
    orbitScale: 0.9,
    kbPos: [2.84, 0.54, -0.68],
    bobSpeed: 1.15,
    bobOffset: 4.0,
  },
  // Row 2: B H A V I K
  {
    letter: "B",
    variant: "dark",
    orbitPos: [-2.35, 0.95, 0.65],
    orbitRot: [0.24, 0.36, -0.18],
    orbitScale: 1.25,
    kbPos: [-3.52, 0.18, 0.72],
    bobSpeed: 0.85,
    bobOffset: 0.7,
  },
  {
    letter: "H",
    variant: "cream",
    orbitPos: [-3.65, 1.35, -0.4],
    orbitRot: [0.15, 0.65, 0.22],
    orbitScale: 0.76,
    kbPos: [-2.11, 0.18, 0.72],
    bobSpeed: 1.2,
    bobOffset: 1.8,
  },
  {
    letter: "A",
    variant: "cream",
    orbitPos: [0.15, -0.42, 0.75],
    orbitRot: [-0.32, 0.24, -0.4],
    orbitScale: 0.92,
    kbPos: [-0.7, 0.18, 0.72],
    bobSpeed: 1.0,
    bobOffset: 2.7,
  },
  {
    letter: "V",
    variant: "cream",
    orbitPos: [1.9, 2.7, -1.2],
    orbitRot: [0.35, -0.25, 0.3],
    orbitScale: 0.78,
    kbPos: [0.71, 0.18, 0.72],
    bobSpeed: 0.92,
    bobOffset: 3.6,
  },
  {
    letter: "I",
    variant: "cream",
    orbitPos: [-1.55, -0.35, -0.4],
    orbitRot: [0.25, 0.3, -0.35],
    orbitScale: 0.8,
    kbPos: [2.12, 0.18, 0.72],
    bobSpeed: 1.12,
    bobOffset: 4.9,
  },
  {
    letter: "K",
    variant: "lime",
    orbitPos: [3.65, 1.45, 0.15],
    orbitRot: [-0.2, -0.35, 0.18],
    orbitScale: 0.98,
    kbPos: [3.53, 0.18, 0.72],
    bobSpeed: 1.02,
    bobOffset: 5.6,
  },
];

const MARKER_COLOR_HEX: Record<ExperienceMarkerColor, string> = {
  violet: "#6324f2",
  cyan: "#2ec5e8",
  pink: "#f43f8e",
  lime: "#b6ff46",
};

let cachedMonitorTex: THREE.CanvasTexture | null = null;
function getMonitorScreenTexture(): THREE.CanvasTexture {
  if (cachedMonitorTex) return cachedMonitorTex;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 440;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Deep IDE background
    ctx.fillStyle = "#11121b";
    ctx.fillRect(0, 0, 1024, 440);

    // Left pane: Code editor
    ctx.fillStyle = "#171825";
    ctx.fillRect(16, 16, 520, 408);
    ctx.fillStyle = "#222436";
    ctx.fillRect(16, 16, 520, 34);

    // Window dots
    ["#ef4444", "#facc15", "#22c55e"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(36 + i * 18, 33, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText("agent_orchestrator.ts", 104, 38);

    const codeLines = [
      { indent: 0, w1: 90, c1: "#8b5cf6", w2: 140, c2: "#e2e8f0" },
      { indent: 1, w1: 75, c1: "#2ec5e8", w2: 185, c2: "#b6ff46" },
      { indent: 2, w1: 110, c1: "#f43f8e", w2: 150, c2: "#cbd5e1" },
      { indent: 2, w1: 65, c1: "#8b5cf6", w2: 210, c2: "#94a3b8" },
      { indent: 1, w1: 130, c1: "#b6ff46", w2: 110, c2: "#e2e8f0" },
      { indent: 0, w1: 50, c1: "#64748b", w2: 0, c2: "#64748b" },
      { indent: 0, w1: 105, c1: "#2ec5e8", w2: 165, c2: "#e2e8f0" },
      { indent: 1, w1: 145, c1: "#8b5cf6", w2: 135, c2: "#b6ff46" },
      { indent: 2, w1: 95, c1: "#f43f8e", w2: 170, c2: "#cbd5e1" },
      { indent: 1, w1: 80, c1: "#2ec5e8", w2: 125, c2: "#94a3b8" },
    ];
    codeLines.forEach((line, idx) => {
      const y = 76 + idx * 30;
      const x = 36 + line.indent * 24;
      ctx.fillStyle = line.c1;
      ctx.fillRect(x, y, line.w1, 10);
      if (line.w2 > 0) {
        ctx.fillStyle = line.c2;
        ctx.fillRect(x + line.w1 + 12, y, line.w2, 10);
      }
    });

    // Right pane: Live AI UI preview card
    ctx.fillStyle = "#f7f5ef";
    ctx.beginPath();
    ctx.roundRect(560, 24, 440, 392, 18);
    ctx.fill();

    // Accent bar inside UI preview
    ctx.fillStyle = "#6324f2";
    ctx.beginPath();
    ctx.roundRect(588, 54, 170, 28, 14);
    ctx.fill();

    ctx.fillStyle = "#111115";
    ctx.fillRect(588, 106, 260, 18);
    ctx.fillStyle = "#5b5c66";
    ctx.fillRect(588, 138, 340, 12);
    ctx.fillRect(588, 160, 290, 12);

    // Lime stat highlight block
    ctx.fillStyle = "#b6ff46";
    ctx.beginPath();
    ctx.roundRect(588, 200, 180, 96, 14);
    ctx.fill();

    ctx.fillStyle = "#111115";
    ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("99.4%", 612, 248);
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText("RAG ACCURACY", 612, 274);

    // Violet graph/status card
    ctx.fillStyle = "#6324f2";
    ctx.beginPath();
    ctx.roundRect(786, 200, 186, 96, 14);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("15-SVC", 810, 248);
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText("RAG + MCP", 810, 274);

    // Bottom timeline pill in UI preview
    ctx.fillStyle = "#e6e2d8";
    ctx.beginPath();
    ctx.roundRect(588, 322, 384, 62, 14);
    ctx.fill();
    ctx.fillStyle = "#6324f2";
    ctx.beginPath();
    ctx.roundRect(602, 336, 140, 34, 10);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.x = -1;
  tex.anisotropy = 8;
  cachedMonitorTex = tex;
  return tex;
}

let cachedChairLogoTex: THREE.CanvasTexture | null = null;
function getChairLogoTexture(): THREE.CanvasTexture {
  if (cachedChairLogoTex) return cachedChairLogoTex;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#1f2028";
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = "#67e8f9";
    ctx.font = '800 68px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KB", 128, 66);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedChairLogoTex = tex;
  return tex;
}

function buildFourPointStarGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const outer = 0.42;
  const inner = 0.13;
  shape.moveTo(0, outer);
  shape.quadraticCurveTo(inner * 0.4, inner * 0.4, outer, 0);
  shape.quadraticCurveTo(inner * 0.4, -inner * 0.4, 0, -outer);
  shape.quadraticCurveTo(-inner * 0.4, -inner * 0.4, -outer, 0);
  shape.quadraticCurveTo(-inner * 0.4, inner * 0.4, 0, outer);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

function buildLightningGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0.05, 0.26);
  shape.lineTo(-0.14, 0.0);
  shape.lineTo(-0.01, 0.0);
  shape.lineTo(-0.07, -0.26);
  shape.lineTo(0.14, 0.01);
  shape.lineTo(0.01, 0.01);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

function buildShieldGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.24);
  shape.lineTo(0.19, 0.17);
  shape.quadraticCurveTo(0.2, -0.08, 0, -0.25);
  shape.quadraticCurveTo(-0.2, -0.08, -0.19, 0.17);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

function buildRoundedWindowGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const w = 0.44;
  const h = 0.31;
  const r = 0.09;
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.035,
    bevelThickness: 0.035,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

const CRAFT_STAGE_POS: [number, number, number] = [STAGE_X.craft, 0, 0];
const AI_STAGE_POS: [number, number, number] = [STAGE_X.ai, 0, 0];
const WORK_STAGE_POS: [number, number, number] = [STAGE_X.work, 0, 0];
const PATH_STAGE_POS: [number, number, number] = [STAGE_X.path, 0, 0];
const CONTACT_STAGE_POS: [number, number, number] = [STAGE_X.contact + 2.05, -0.24, 0];
const HERO_STAGE_POS: [number, number, number] = [STAGE_X.hero, 0, 0];
const ABOUT_STAGE_POS: [number, number, number] = [STAGE_X.about - 1.55, 0, 0];
const PRESENT_AVATAR_POS: [number, number, number] = [-0.25, 0, 0];
const WORK_AVATAR_INIT_POS: [number, number, number] = [-3.0, 0.05, 0.25];
const PATH_AVATAR_POS: [number, number, number] = [-0.95, 0.03, 0.1];
const PATH_AVATAR_ROT: [number, number, number] = [0, Math.PI / 2, 0];

export const StudioStages: React.FC<StudioStagesProps> = memo(({
  theme,
  heroScrollProgress = 0,
  heroScrollProgressRef,
  heroIsPartB,
  activeCraftIndex,
  activePillarIndex,
  activeWorkIndex = 0,
  pathIndex,
  pathProgress,
  pathProgressRef,
  pathMarkers,
  deskRotationY = 0.58,
  deskRotationRef,
  lookOffset,
  lookOffsetRef,
  onSelectPathIndex,
  onHeroKeyClick,
}) => {
  // Stage visibility groups (driven smoothly by camera X in useFrame)
  const heroGroupRef = useRef<THREE.Group>(null);
  const aboutGroupRef = useRef<THREE.Group>(null);
  const craftGroupRef = useRef<THREE.Group>(null);
  const aiGroupRef = useRef<THREE.Group>(null);
  const workGroupRef = useRef<THREE.Group>(null);
  const pathGroupRef = useRef<THREE.Group>(null);
  const contactGroupRef = useRef<THREE.Group>(null);

  // Hero morph refs
  const heroKeyRefs = useRef<Array<THREE.Group | null>>([]);
  const heroAvatarSeatRef = useRef<THREE.Group>(null);
  const heroAvatarPose =
    typeof heroIsPartB === "boolean"
      ? heroIsPartB
        ? "keyboard-sit"
        : "hero-sit"
      : heroScrollProgress > 0.52
        ? "keyboard-sit"
        : "hero-sit";

  // About interactive desk rotation ref
  const deskRigRef = useRef<THREE.Group>(null);

  // Work avatar subtle turn ref
  const workAvatarRef = useRef<THREE.Group>(null);

  // Craft & AI icon refs
  const craftIconRefs = useRef<Array<THREE.Group | null>>([]);
  const aiIconRefs = useRef<Array<THREE.Group | null>>([]);
  const aiSparkleRef = useRef<THREE.Group>(null);

  // Path track & walking refs
  const pathTrackRef = useRef<THREE.Group>(null);
  const walkPhaseRef = useRef(0);
  const prevTrackOffsetRef = useRef(0);
  const currentTrackOffsetRef = useRef(0);

  // Initialize initial desk rotation once without resetting during drag/re-renders
  useEffect(() => {
    if (deskRigRef.current) {
      deskRigRef.current.rotation.y = deskRotationRef ? deskRotationRef.current : deskRotationY;
    }
  }, [deskRotationRef, deskRotationY]);

  // Shared sculpted icon geometries
  const iconGeos = useMemo(
    () => ({
      star: buildFourPointStarGeometry(),
      lightning: buildLightningGeometry(),
      shield: buildShieldGeometry(),
      window: buildRoundedWindowGeometry(),
    }),
    []
  );

  const monitorTexture = useMemo(() => getMonitorScreenTexture(), []);
  const chairLogoTexture = useMemo(() => getChairLogoTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const t = state.clock.getElapsedTime();
    const camX = state.camera.position.x;

    // Cull only stages well outside the camera pan window so glides never hit empty gaps
    const isNearCamera = (section: SectionId) =>
      Math.abs(STAGE_X[section] - camX) <= (section === "path" ? 24.5 : 28);

    if (heroGroupRef.current) heroGroupRef.current.visible = isNearCamera("hero");
    if (aboutGroupRef.current) aboutGroupRef.current.visible = isNearCamera("about");
    if (craftGroupRef.current) craftGroupRef.current.visible = isNearCamera("craft");
    if (aiGroupRef.current) aiGroupRef.current.visible = isNearCamera("ai");
    if (workGroupRef.current) workGroupRef.current.visible = isNearCamera("work");
    if (pathGroupRef.current) pathGroupRef.current.visible = isNearCamera("path");
    if (contactGroupRef.current) contactGroupRef.current.visible = isNearCamera("contact");

    const liveHeroProgress = heroScrollProgressRef
      ? heroScrollProgressRef.current
      : heroScrollProgress;

    // 1. HERO MORPH: Giant purple keycap + orbiting keys -> 2-row KALVA / BHAVIK keyboard
    if (heroGroupRef.current?.visible) {
      const morph = THREE.MathUtils.smoothstep(liveHeroProgress, 0.06, 0.56);
      HERO_KEYS.forEach((spec, idx) => {
        const g = heroKeyRefs.current[idx];
        if (!g) return;

        const bobY =
          idx === 0
            ? Math.sin(t * spec.bobSpeed) * 0.045 * (1 - morph)
            : Math.sin(t * spec.bobSpeed + spec.bobOffset) * 0.14 * (1 - morph);
        const bobRot =
          idx === 0
            ? 0
            : Math.sin(t * 0.7 + spec.bobOffset) * 0.12 * (1 - morph);

        const targetX = THREE.MathUtils.lerp(spec.orbitPos[0], spec.kbPos[0], morph);
        const targetY = THREE.MathUtils.lerp(spec.orbitPos[1] + bobY, spec.kbPos[1], morph);
        const targetZ = THREE.MathUtils.lerp(spec.orbitPos[2], spec.kbPos[2], morph);

        const targetRx = THREE.MathUtils.lerp(spec.orbitRot[0], 0.34, morph);
        const targetRy = THREE.MathUtils.lerp(spec.orbitRot[1] + bobRot, 0, morph);
        const targetRz = THREE.MathUtils.lerp(spec.orbitRot[2], 0, morph);

        const kbKeyScale = idx === 0 ? 1.12 : 1.06;
        const targetScale = THREE.MathUtils.lerp(spec.orbitScale, kbKeyScale, morph);

        g.position.x = THREE.MathUtils.damp(g.position.x, targetX, 11, dt);
        g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 11, dt);
        g.position.z = THREE.MathUtils.damp(g.position.z, targetZ, 11, dt);

        g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetRx, 11, dt);
        g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetRy, 11, dt);
        g.rotation.z = THREE.MathUtils.damp(g.rotation.z, targetRz, 11, dt);

        const s = THREE.MathUtils.damp(g.scale.x, targetScale, 11, dt);
        g.scale.setScalar(s);
      });

      if (heroAvatarSeatRef.current) {
        // Keep Kalva upright relative to the tilted keycap
        heroAvatarSeatRef.current.rotation.x = THREE.MathUtils.lerp(-0.14, -0.26, morph);
      }
    }

    // 2. ABOUT: Interactive drag-to-rotate desk setup
    if (aboutGroupRef.current?.visible && deskRigRef.current) {
      const targetDeskY = deskRotationRef ? deskRotationRef.current : deskRotationY;
      deskRigRef.current.rotation.y = THREE.MathUtils.damp(
        deskRigRef.current.rotation.y,
        targetDeskY,
        10,
        dt
      );
    }

    // 3. CRAFT: Floating 3D icons reacting to activeCraftIndex
    if (craftGroupRef.current?.visible) {
      const slotTargets: Array<[number, number, number]> = [
        [-1.42, 1.56, 0.25], // spotlight above Kalva's presenting right hand
        [0.62, 1.85, -0.45],
        [-2.25, 0.85, -0.35],
      ];
      craftIconRefs.current.forEach((g, idx) => {
        if (!g) return;
        const relSlot = (idx - activeCraftIndex + 3) % 3;
        const [tx, ty, tz] = slotTargets[relSlot];
        const bob = Math.sin(t * 2.0 + idx * 1.8) * 0.07;
        const targetScale = relSlot === 0 ? 1.18 : 0.72;

        g.position.x = THREE.MathUtils.damp(g.position.x, tx, 9, dt);
        g.position.y = THREE.MathUtils.damp(g.position.y, ty + bob, 9, dt);
        g.position.z = THREE.MathUtils.damp(g.position.z, tz, 9, dt);
        g.rotation.y = THREE.MathUtils.damp(
          g.rotation.y,
          relSlot === 0 ? Math.sin(t * 1.1) * 0.22 : 0.35 * (relSlot === 1 ? -1 : 1),
          9,
          dt
        );
        const s = THREE.MathUtils.damp(g.scale.x, targetScale, 9, dt);
        g.scale.setScalar(s);
      });
    }

    // 4. AI: 6 PromptPillar icons + central sparkle star reacting to activePillarIndex
    if (aiGroupRef.current?.visible) {
      if (aiSparkleRef.current) {
        aiSparkleRef.current.position.y = 1.48 + Math.sin(t * 2.3) * 0.06;
        aiSparkleRef.current.rotation.y = Math.sin(t * 0.9) * 0.35;
      }

      const haloOffsets: Array<[number, number, number]> = [
        [-1.35, 1.56, 0.35], // spotlight above hand
        [-1.55, 2.55, -0.15],
        [-2.25, 2.02, -0.1],
        [-2.58, 1.48, 0.05],
        [-2.05, 1.12, 0.22],
        [-0.82, 2.15, -0.12],
      ];

      aiIconRefs.current.forEach((g, idx) => {
        if (!g) return;
        const rel = (idx - activePillarIndex + 6) % 6;
        const [tx, ty, tz] = haloOffsets[rel];
        const bob = Math.sin(t * 2.1 + idx * 1.2) * 0.06;
        const targetScale = rel === 0 ? 1.26 : 0.78;

        g.position.x = THREE.MathUtils.damp(g.position.x, tx, 9, dt);
        g.position.y = THREE.MathUtils.damp(g.position.y, ty + bob, 9, dt);
        g.position.z = THREE.MathUtils.damp(g.position.z, tz, 9, dt);
        g.rotation.y = THREE.MathUtils.damp(
          g.rotation.y,
          rel === 0 ? Math.sin(t * 1.3) * 0.28 : 0.15,
          9,
          dt
        );
        const s = THREE.MathUtils.damp(g.scale.x, targetScale, 9, dt);
        g.scale.setScalar(s);
      });
    }

    // 5. WORK: Subtle responsive lean toward newly selected project
    if (workGroupRef.current?.visible && workAvatarRef.current) {
      const targetZ = 0.25 + Math.sin(activeWorkIndex * 1.1) * 0.08;
      const targetRotY = 0.22 + ((activeWorkIndex % 3) - 1) * 0.05;
      workAvatarRef.current.position.z = THREE.MathUtils.damp(
        workAvatarRef.current.position.z,
        targetZ,
        9,
        dt
      );
      workAvatarRef.current.rotation.y = THREE.MathUtils.damp(
        workAvatarRef.current.rotation.y,
        targetRotY,
        9,
        dt
      );
    }

    // 6. PATH: Continuous purple track + diamond milestones + synced walkPhase
    if (pathGroupRef.current?.visible) {
      const livePathProgress = pathProgressRef ? pathProgressRef.current : pathProgress;
      const milestoneSpacing = 3.5;
      const maxIdx = Math.max(1, pathMarkers.length - 1);
      const effectiveIndex =
        typeof livePathProgress === "number" ? livePathProgress * maxIdx : pathIndex;
      const targetTrackOffset = -effectiveIndex * milestoneSpacing;

      currentTrackOffsetRef.current = THREE.MathUtils.damp(
        currentTrackOffsetRef.current,
        targetTrackOffset,
        8,
        dt
      );
      if (pathTrackRef.current) {
        pathTrackRef.current.position.x = currentTrackOffsetRef.current;
      }

      const deltaTravel = Math.abs(
        currentTrackOffsetRef.current - prevTrackOffsetRef.current
      );
      prevTrackOffsetRef.current = currentTrackOffsetRef.current;
      if (deltaTravel > 0.0005) {
        walkPhaseRef.current += deltaTravel * 2.6;
      }
    }
  });

  // Track ties & nodes count for Path stage (kept compact inside Path's bay)
  const trackMinX = -4.2;
  const trackMaxX = Math.max(11.5, (pathMarkers.length - 1) * 3.5 + 1.4);
  const trackLength = trackMaxX - trackMinX;
  const cubeTiePositions = useMemo(() => {
    const arr: number[] = [];
    for (let x = trackMinX + 0.5; x <= trackMaxX - 0.5; x += 1.25) {
      arr.push(x);
    }
    return arr;
  }, [trackMaxX, trackMinX]);

  const pedestalStemColor = theme === "day" ? "#f3efe4" : "#2e2b3f";

  return (
    <group>
      {/* ==================== 1. HERO STAGE ==================== */}
      <group ref={heroGroupRef} position={HERO_STAGE_POS}>
        {HERO_KEYS.map((spec, idx) => (
          <group
            key={`${spec.letter}-${idx}`}
            ref={(el) => {
              heroKeyRefs.current[idx] = el;
            }}
            position={spec.orbitPos}
            rotation={spec.orbitRot}
            scale={spec.orbitScale}
          >
            <KeycapMesh
              label={spec.letter}
              variant={spec.variant}
              interactive
              onClick={() => onHeroKeyClick?.(spec.letter, idx)}
            />
            {idx === 0 && (
              <group ref={heroAvatarSeatRef} position={[0, 0.62, -0.02]} scale={0.46}>
                <KalvaAvatar
                  pose={heroAvatarPose}
                  lookOffset={lookOffset}
                  lookOffsetRef={lookOffsetRef}
                />
              </group>
            )}
          </group>
        ))}
      </group>

      {/* ==================== 2. ABOUT STAGE (Interactive Desk) ==================== */}
      <group ref={aboutGroupRef} position={ABOUT_STAGE_POS}>
        <group ref={deskRigRef}>
          {/* Matte White/Cream Tabletop */}
          <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.75, 0.07, 1.28]} />
            <meshStandardMaterial color="#f5f2ea" roughness={0.55} />
          </mesh>
          {/* Desk edge trim */}
          <mesh position={[0, 0.75, 0]}>
            <boxGeometry args={[2.73, 0.02, 1.26]} />
            <meshStandardMaterial color="#ddd7c8" roughness={0.6} />
          </mesh>

          {/* 4 Dark Angled Metal Desk Legs */}
          {[
            [-1.22, 0.375, -0.52, -0.04, 0.06],
            [1.22, 0.375, -0.52, -0.04, -0.06],
            [-1.22, 0.375, 0.52, 0.04, 0.06],
            [1.22, 0.375, 0.52, 0.04, -0.06],
          ].map(([lx, ly, lz, rx, rz], i) => (
            <mesh
              key={i}
              position={[lx, ly, lz]}
              rotation={[rx, 0, rz]}
              castShadow
              receiveShadow
            >
              <cylinderGeometry args={[0.028, 0.022, 0.76, 12]} />
              <meshStandardMaterial color="#181920" roughness={0.45} metalness={0.55} />
            </mesh>
          ))}

          {/* Curved Ultrawide Monitor on Silver V-Stand */}
          <group position={[-0.08, 0.815, -0.34]}>
            {/* Silver V-Stand */}
            <mesh position={[0, 0.14, -0.04]} rotation={[0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.08, 0.28, 0.04]} />
              <meshStandardMaterial color="#c9ced8" roughness={0.3} metalness={0.75} />
            </mesh>
            <mesh position={[-0.14, 0.012, 0.06]} rotation={[0, 0.42, 0]} castShadow>
              <boxGeometry args={[0.04, 0.02, 0.34]} />
              <meshStandardMaterial color="#c9ced8" roughness={0.3} metalness={0.75} />
            </mesh>
            <mesh position={[0.14, 0.012, 0.06]} rotation={[0, -0.42, 0]} castShadow>
              <boxGeometry args={[0.04, 0.02, 0.34]} />
              <meshStandardMaterial color="#c9ced8" roughness={0.3} metalness={0.75} />
            </mesh>

            {/* Curved Chassis & Screen */}
            <group position={[0, 0.46, 2.35]} rotation={[0, Math.PI, 0]}>
              {/* Outer dark curved back shell */}
              <mesh castShadow>
                <cylinderGeometry
                  args={[2.4, 2.4, 0.56, 36, 1, true, -0.36, 0.72]}
                />
                <meshStandardMaterial
                  color="#16171f"
                  roughness={0.38}
                  metalness={0.4}
                  side={THREE.DoubleSide}
                />
              </mesh>
              {/* Inner glowing curved display */}
              <mesh>
                <cylinderGeometry
                  args={[2.385, 2.385, 0.51, 36, 1, true, -0.345, 0.69]}
                />
                <meshStandardMaterial
                  map={monitorTexture}
                  emissive="#1e1b4b"
                  emissiveIntensity={0.32}
                  roughness={0.22}
                  side={THREE.BackSide}
                />
              </mesh>
              {/* Subtle violet under-bezel glow strip */}
              <mesh position={[0, -0.27, 2.38]}>
                <boxGeometry args={[1.4, 0.014, 0.02]} />
                <meshBasicMaterial color="#7c3aed" />
              </mesh>
            </group>
          </group>

          {/* Dark Violet Desk Mat */}
          <mesh position={[-0.08, 0.818, 0.22]} receiveShadow>
            <boxGeometry args={[1.18, 0.008, 0.52]} />
            <meshStandardMaterial color="#2f2554" roughness={0.85} />
          </mesh>

          {/* Glowing Mechanical Keyboard */}
          <group position={[-0.14, 0.832, 0.2]} rotation={[0.04, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.58, 0.022, 0.2]} />
              <meshStandardMaterial color="#181920" roughness={0.4} metalness={0.3} />
            </mesh>
            {/* RGB keycap glow rows */}
            <mesh position={[0, 0.014, 0]}>
              <boxGeometry args={[0.54, 0.008, 0.16]} />
              <meshStandardMaterial
                color="#6324f2"
                emissive="#7c3aed"
                emissiveIntensity={0.75}
                roughness={0.3}
              />
            </mesh>
          </group>

          {/* Wireless Mouse */}
          <mesh position={[0.32, 0.832, 0.22]} scale={[0.75, 0.45, 1.15]} castShadow>
            <sphereGeometry args={[0.045, 14, 12]} />
            <meshStandardMaterial color="#1d1e26" roughness={0.35} />
          </mesh>

          {/* Ceramic Accent Mug */}
          <group position={[-0.86, 0.815, 0.22]}>
            <mesh position={[0, 0.055, 0]} castShadow>
              <cylinderGeometry args={[0.052, 0.048, 0.11, 18]} />
              <meshStandardMaterial color="#d91e6b" roughness={0.32} />
            </mesh>
            <mesh position={[-0.055, 0.055, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.028, 0.008, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#d91e6b" roughness={0.32} />
            </mesh>
            <mesh position={[0, 0.106, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.044, 16]} />
              <meshStandardMaterial color="#2a1810" roughness={0.2} />
            </mesh>
          </group>

          {/* Windowed PC Tower on Back-Right Corner */}
          <group position={[1.05, 0.815, -0.22]}>
            <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.28, 0.52, 0.5]} />
              <meshStandardMaterial color="#f0ede6" roughness={0.42} />
            </mesh>
            {/* Dark tempered glass window */}
            <mesh position={[-0.142, 0.26, 0]}>
              <boxGeometry args={[0.006, 0.44, 0.42]} />
              <meshStandardMaterial color="#12131a" roughness={0.18} metalness={0.5} />
            </mesh>
            {/* 3 Glowing RGB Fans inside */}
            {[
              [0.37, -0.1, "#b6ff46"],
              [0.24, -0.1, "#6324f2"],
              [0.12, 0.08, "#2ec5e8"],
            ].map(([fy, fz, fcol], idx) => (
              <mesh
                key={idx}
                position={[-0.146, fy as number, fz as number]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <torusGeometry args={[0.052, 0.011, 10, 20]} />
                <meshBasicMaterial color={fcol as string} />
              </mesh>
            ))}
          </group>

          {/* Ergonomic Dark Gaming Chair with KB Headrest */}
          <group position={[-0.08, 0, 0.66]} rotation={[0, Math.PI, 0]}>
            {/* 5-star caster base */}
            {[0, 1, 2, 3, 4].map((idx) => {
              const a = (idx / 5) * Math.PI * 2;
              return (
                <group key={idx} rotation={[0, a, 0]}>
                  <mesh position={[0, 0.055, 0.16]} rotation={[0.12, 0, 0]} castShadow>
                    <boxGeometry args={[0.045, 0.028, 0.3]} />
                    <meshStandardMaterial color="#1c1d24" roughness={0.45} metalness={0.35} />
                  </mesh>
                  <mesh position={[0, 0.028, 0.29]} rotation={[0, 0, Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.028, 0.028, 0.026, 12]} />
                    <meshStandardMaterial color="#111216" roughness={0.6} />
                  </mesh>
                </group>
              );
            })}
            {/* Gas lift cylinder */}
            <mesh position={[0, 0.24, 0]} castShadow>
              <cylinderGeometry args={[0.032, 0.038, 0.34, 14]} />
              <meshStandardMaterial color="#181920" roughness={0.4} metalness={0.5} />
            </mesh>
            {/* Seat cushion */}
            <mesh position={[0, 0.44, 0.02]} castShadow receiveShadow>
              <boxGeometry args={[0.52, 0.09, 0.5]} />
              <meshStandardMaterial color="#23242c" roughness={0.68} />
            </mesh>
            {/* Armrests */}
            {[-0.29, 0.29].map((ax, i) => (
              <group key={i} position={[ax, 0.56, 0.02]}>
                <mesh position={[0, -0.06, 0]} castShadow>
                  <boxGeometry args={[0.035, 0.18, 0.045]} />
                  <meshStandardMaterial color="#16171d" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0.04, 0.02]} castShadow>
                  <boxGeometry args={[0.08, 0.03, 0.28]} />
                  <meshStandardMaterial color="#1f2028" roughness={0.55} />
                </mesh>
              </group>
            ))}
            {/* Sculpted Racing Backrest */}
            <group position={[0, 0.88, -0.22]} rotation={[-0.12, 0, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.48, 0.82, 0.09]} />
                <meshStandardMaterial color="#23242c" roughness={0.68} />
              </mesh>
              {/* Cyan/violet trim accent */}
              <mesh position={[0, 0, -0.048]}>
                <boxGeometry args={[0.44, 0.76, 0.01]} />
                <meshStandardMaterial color="#1b1c23" roughness={0.6} />
              </mesh>
              {/* Crisp KB headrest logo facing rear camera */}
              <mesh position={[0, 0.28, -0.055]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[0.24, 0.12]} />
                <meshBasicMaterial map={chairLogoTexture} />
              </mesh>
            </group>

            {/* Kalva seated at desk working */}
            <KalvaAvatar pose="desk-work" position={[0, 0.48, 0.02]} />
          </group>
        </group>
      </group>

      {/* ==================== 3. CRAFT STAGE ==================== */}
      <group ref={craftGroupRef} position={CRAFT_STAGE_POS}>
        <KalvaAvatar
          pose="craft-present"
          position={PRESENT_AVATAR_POS}
          lookOffset={lookOffset}
          lookOffsetRef={lookOffsetRef}
        />

        {/* Icon 0: Purple </> Code Window */}
        <group
          ref={(el) => {
            craftIconRefs.current[0] = el;
          }}
          position={[-1.42, 1.56, 0.25]}
        >
          <mesh geometry={iconGeos.window} castShadow>
            <meshStandardMaterial color="#6324f2" roughness={0.32} metalness={0.08} />
          </mesh>
          {/* Window traffic-light dots */}
          {[
            [-0.28, 0.19, "#ef4444"],
            [-0.19, 0.19, "#facc15"],
            [-0.1, 0.19, "#22c55e"],
          ].map(([dx, dy, col], i) => (
            <mesh key={i} position={[dx as number, dy as number, 0.095]}>
              <sphereGeometry args={[0.026, 12, 10]} />
              <meshStandardMaterial color={col as string} roughness={0.3} />
            </mesh>
          ))}
          {/* 3D White </> symbol */}
          <group position={[0, -0.03, 0.1]}>
            {/* < */}
            <mesh position={[-0.22, 0.04, 0]} rotation={[0, 0, -0.7]}>
              <capsuleGeometry args={[0.024, 0.11, 6, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.28} />
            </mesh>
            <mesh position={[-0.22, -0.04, 0]} rotation={[0, 0, 0.7]}>
              <capsuleGeometry args={[0.024, 0.11, 6, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.28} />
            </mesh>
            {/* / */}
            <mesh position={[0, 0, 0]} rotation={[0, 0, -0.3]}>
              <capsuleGeometry args={[0.024, 0.2, 6, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.28} />
            </mesh>
            {/* > */}
            <mesh position={[0.22, 0.04, 0]} rotation={[0, 0, 0.7]}>
              <capsuleGeometry args={[0.024, 0.11, 6, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.28} />
            </mesh>
            <mesh position={[0.22, -0.04, 0]} rotation={[0, 0, -0.7]}>
              <capsuleGeometry args={[0.024, 0.11, 6, 10]} />
              <meshStandardMaterial color="#ffffff" roughness={0.28} />
            </mesh>
          </group>
        </group>

        {/* Icon 1: AI & LLM Lime/Violet Neural Star */}
        <group
          ref={(el) => {
            craftIconRefs.current[1] = el;
          }}
          position={[0.62, 1.85, -0.45]}
        >
          <mesh geometry={iconGeos.star} scale={0.95} castShadow>
            <meshStandardMaterial
              color="#b6ff46"
              emissive="#84cc16"
              emissiveIntensity={0.22}
              roughness={0.28}
            />
          </mesh>
          <mesh rotation={[0.4, 0.6, 0]} castShadow>
            <torusGeometry args={[0.44, 0.032, 12, 32]} />
            <meshStandardMaterial color="#6324f2" roughness={0.3} />
          </mesh>
          <mesh position={[0.36, 0.22, 0.15]}>
            <sphereGeometry args={[0.065, 14, 12]} />
            <meshStandardMaterial color="#2ec5e8" roughness={0.25} />
          </mesh>
        </group>

        {/* Icon 2: Pink & Yellow Layered Mobile / Flutter Cards */}
        <group
          ref={(el) => {
            craftIconRefs.current[2] = el;
          }}
          position={[-2.25, 0.85, -0.35]}
        >
          {/* Back cream mobile card */}
          <mesh position={[-0.08, 0.04, -0.06]} rotation={[0, 0.2, 0.12]} castShadow>
            <boxGeometry args={[0.36, 0.54, 0.05]} />
            <meshStandardMaterial color="#f3efe4" roughness={0.4} />
          </mesh>
          {/* Front pink angled play/motion card */}
          <mesh position={[0.06, -0.02, 0.05]} rotation={[0.1, -0.22, -0.15]} castShadow>
            <boxGeometry args={[0.34, 0.34, 0.07]} />
            <meshStandardMaterial color="#f43f8e" roughness={0.34} />
          </mesh>
          {/* Yellow diamond Flutter accent */}
          <mesh position={[-0.14, -0.12, 0.12]} rotation={[0, 0, Math.PI / 4]} castShadow>
            <boxGeometry args={[0.18, 0.18, 0.06]} />
            <meshStandardMaterial color="#facc15" roughness={0.32} />
          </mesh>
        </group>
      </group>

      {/* ==================== 4. AI & PROMPTING STAGE ==================== */}
      <group ref={aiGroupRef} position={AI_STAGE_POS}>
        <KalvaAvatar
          pose="ai-present"
          position={PRESENT_AVATAR_POS}
          lookOffset={lookOffset}
          lookOffsetRef={lookOffsetRef}
        />

        {/* Central Violet 4-point AI Sparkle + Gold Sparkle */}
        <group ref={aiSparkleRef} position={[-1.42, 1.48, 0.18]}>
          <mesh geometry={iconGeos.star} scale={0.92} castShadow>
            <meshStandardMaterial
              color="#6324f2"
              emissive="#4c1d95"
              emissiveIntensity={0.2}
              roughness={0.26}
            />
          </mesh>
          <mesh geometry={iconGeos.star} position={[0.42, 0.42, -0.08]} scale={0.38} castShadow>
            <meshStandardMaterial color="#facc15" roughness={0.28} />
          </mesh>
        </group>

        {/* Pillar 0: Research (Cyan Magnifying Glass) */}
        <group
          ref={(el) => {
            aiIconRefs.current[0] = el;
          }}
          position={[-1.35, 1.56, 0.35]}
        >
          <mesh position={[0, 0.08, 0]} castShadow>
            <torusGeometry args={[0.2, 0.055, 16, 32]} />
            <meshStandardMaterial color="#2ec5e8" roughness={0.26} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.015, 24]} />
            <meshStandardMaterial
              color="#e0f7fa"
              transparent
              opacity={0.42}
              roughness={0.12}
            />
          </mesh>
          <mesh position={[0.18, -0.14, 0]} rotation={[0, 0, 0.72]} castShadow>
            <capsuleGeometry args={[0.042, 0.22, 8, 12]} />
            <meshStandardMaterial color="#f3efe4" roughness={0.42} />
          </mesh>
        </group>

        {/* Pillar 1: Speed (Yellow/Lime Lightning Bolt) */}
        <group
          ref={(el) => {
            aiIconRefs.current[1] = el;
          }}
          position={[-1.55, 2.55, -0.15]}
        >
          <mesh geometry={iconGeos.lightning} castShadow>
            <meshStandardMaterial
              color="#facc15"
              emissive="#eab308"
              emissiveIntensity={0.2}
              roughness={0.28}
            />
          </mesh>
        </group>

        {/* Pillar 2: Precision (Pink Concentric Target) */}
        <group
          ref={(el) => {
            aiIconRefs.current[2] = el;
          }}
          position={[-2.25, 2.02, -0.1]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.06, 24]} />
            <meshStandardMaterial color="#f43f8e" roughness={0.34} />
          </mesh>
          <mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.06, 24]} />
            <meshStandardMaterial color="#f3efe4" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.06, 20]} />
            <meshStandardMaterial color="#f43f8e" roughness={0.32} />
          </mesh>
        </group>

        {/* Pillar 3: Security (Lime Shield) */}
        <group
          ref={(el) => {
            aiIconRefs.current[3] = el;
          }}
          position={[-2.58, 1.48, 0.05]}
        >
          <mesh geometry={iconGeos.shield} castShadow>
            <meshStandardMaterial color="#84cc16" roughness={0.34} />
          </mesh>
          {/* Dark checkmark */}
          <mesh position={[-0.035, -0.02, 0.06]} rotation={[0, 0, 0.65]}>
            <capsuleGeometry args={[0.016, 0.06, 6, 8]} />
            <meshStandardMaterial color="#111115" roughness={0.4} />
          </mesh>
          <mesh position={[0.035, 0.015, 0.06]} rotation={[0, 0, -0.65]}>
            <capsuleGeometry args={[0.016, 0.11, 6, 8]} />
            <meshStandardMaterial color="#111115" roughness={0.4} />
          </mesh>
        </group>

        {/* Pillar 4: Deployment (Violet Rocket) */}
        <group
          ref={(el) => {
            aiIconRefs.current[4] = el;
          }}
          position={[-2.05, 1.12, 0.22]}
          rotation={[0, 0, -0.25]}
        >
          <mesh position={[0, 0.04, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.18, 10, 16]} />
            <meshStandardMaterial color="#6324f2" roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.21, 0]} castShadow>
            <coneGeometry args={[0.088, 0.13, 16]} />
            <meshStandardMaterial color="#f3efe4" roughness={0.38} />
          </mesh>
          {/* Window */}
          <mesh position={[0, 0.06, 0.082]}>
            <sphereGeometry args={[0.034, 12, 10]} />
            <meshStandardMaterial color="#2ec5e8" roughness={0.2} />
          </mesh>
          {/* Thruster flame */}
          <mesh position={[0, -0.16, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.055, 0.11, 12]} />
            <meshStandardMaterial
              color="#fb923c"
              emissive="#f97316"
              emissiveIntensity={0.5}
              roughness={0.3}
            />
          </mesh>
        </group>

        {/* Pillar 5: Agents (Cute Mini Robot Head) */}
        <group
          ref={(el) => {
            aiIconRefs.current[5] = el;
          }}
          position={[-0.82, 2.15, -0.12]}
        >
          {/* Head */}
          <mesh castShadow>
            <boxGeometry args={[0.32, 0.24, 0.22]} />
            <meshStandardMaterial color="#f3efe4" roughness={0.38} />
          </mesh>
          {/* Visor */}
          <mesh position={[0, 0.01, 0.112]}>
            <boxGeometry args={[0.24, 0.11, 0.02]} />
            <meshStandardMaterial color="#151519" roughness={0.2} />
          </mesh>
          {/* Cyan eyes */}
          <mesh position={[-0.055, 0.01, 0.125]}>
            <sphereGeometry args={[0.022, 12, 10]} />
            <meshBasicMaterial color="#2ec5e8" />
          </mesh>
          <mesh position={[0.055, 0.01, 0.125]}>
            <sphereGeometry args={[0.022, 12, 10]} />
            <meshBasicMaterial color="#2ec5e8" />
          </mesh>
          {/* Ear pods */}
          <mesh position={[-0.175, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 0.04, 12]} />
            <meshStandardMaterial color="#6324f2" roughness={0.32} />
          </mesh>
          <mesh position={[0.175, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 0.04, 12]} />
            <meshStandardMaterial color="#6324f2" roughness={0.32} />
          </mesh>
          {/* Antenna */}
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.09, 8]} />
            <meshStandardMaterial color="#18181b" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.21, 0]}>
            <sphereGeometry args={[0.028, 12, 10]} />
            <meshStandardMaterial color="#b6ff46" emissive="#84cc16" emissiveIntensity={0.3} />
          </mesh>
        </group>
      </group>

      {/* ==================== 5. WORK STAGE (Left-positioned showcase) ==================== */}
      <group ref={workGroupRef} position={WORK_STAGE_POS}>
        <group ref={workAvatarRef} position={WORK_AVATAR_INIT_POS}>
          <KalvaAvatar
            pose="work-showcase"
            lookOffset={lookOffset}
            lookOffsetRef={lookOffsetRef}
          />
        </group>
      </group>

      {/* ==================== 6. PATH STAGE (Track + Diamond Beacons + Walking Avatar) ==================== */}
      <group ref={pathGroupRef} position={PATH_STAGE_POS}>
        {/* Kalva walking in right-facing profile along the purple track */}
        <KalvaAvatar
          pose="path-walk"
          position={PATH_AVATAR_POS}
          rotation={PATH_AVATAR_ROT}
          walkPhaseRef={walkPhaseRef}
        />

        {/* Continuous sliding purple track & diamond milestone pedestals */}
        <group ref={pathTrackRef}>
          {/* Continuous purple 3D rail */}
          <mesh
            position={[(trackMinX + trackMaxX) / 2, 0.035, 0.1]}
            rotation={[0, 0, Math.PI / 2]}
            receiveShadow
          >
            <cylinderGeometry args={[0.028, 0.028, trackLength, 14]} />
            <meshStandardMaterial color="#6324f2" roughness={0.34} />
          </mesh>

          {/* Small purple cube track ties */}
          {cubeTiePositions.map((cx, i) => (
            <mesh key={i} position={[cx, 0.042, 0.1]}>
              <boxGeometry args={[0.085, 0.085, 0.085]} />
              <meshStandardMaterial color="#6324f2" roughness={0.34} />
            </mesh>
          ))}

          {/* Diamond Milestone Beacons on Pedestals */}
          {pathMarkers.map((markerColor, idx) => {
            const mx = idx * 3.5;
            const hex = MARKER_COLOR_HEX[markerColor];
            const isActive = idx === pathIndex;
            return (
              <group key={idx} position={[mx, 0, 0]}>
                {/* Glowing white node sphere on track */}
                <mesh position={[0, 0.06, 0.1]} castShadow>
                  <sphereGeometry args={[0.088, 16, 14]} />
                  <meshStandardMaterial color="#f7f5ef" roughness={0.32} />
                </mesh>
                <mesh position={[0, 0.06, 0.1]} rotation={[0, 0, 0]}>
                  <torusGeometry args={[0.11, 0.015, 10, 24]} />
                  <meshStandardMaterial color="#6324f2" roughness={0.3} />
                </mesh>

                {/* Pedestal base & stem behind the track */}
                <group
                  position={[0, 0, -0.75]}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPathIndex?.(idx);
                  }}
                >
                  {/* Base circular foot */}
                  <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
                    <cylinderGeometry args={[0.25, 0.27, 0.036, 24]} />
                    <meshStandardMaterial color={pedestalStemColor} roughness={0.45} />
                  </mesh>
                  {/* Colored rim on pedestal base */}
                  <mesh position={[0, 0.022, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.26, 0.016, 10, 28]} />
                    <meshStandardMaterial color={hex} roughness={0.32} />
                  </mesh>
                  {/* Vertical slender pole */}
                  <mesh position={[0, 0.56, 0]} castShadow>
                    <cylinderGeometry args={[0.022, 0.026, 1.06, 12]} />
                    <meshStandardMaterial color={pedestalStemColor} roughness={0.42} />
                  </mesh>
                  {/* Small colored sphere node */}
                  <mesh position={[0, 1.12, 0]} castShadow>
                    <sphereGeometry args={[0.048, 14, 12]} />
                    <meshStandardMaterial color={hex} roughness={0.28} />
                  </mesh>
                  {/* Chamfered Diamond Milestone Plaque */}
                  <group
                    position={[0, 1.46, 0]}
                    rotation={[0, 0, Math.PI / 4]}
                    scale={isActive ? 1.12 : 0.96}
                  >
                    <mesh castShadow>
                      <boxGeometry args={[0.38, 0.38, 0.1]} />
                      <meshStandardMaterial
                        color={hex}
                        roughness={0.26}
                        metalness={0.08}
                        emissive={isActive ? hex : "#000000"}
                        emissiveIntensity={isActive ? 0.18 : 0}
                      />
                    </mesh>
                  </group>
                </group>
              </group>
            );
          })}
        </group>
      </group>

      {/* ==================== 7. CONTACT STAGE ==================== */}
      <group ref={contactGroupRef} position={CONTACT_STAGE_POS}>
        <group position={[0, 0.1, 0]} rotation={[0.14, -0.22, 0]}>
          {/* Tilted Neon-Lime Keycap */}
          <KeycapMesh variant="lime" label="" scale={1.95} />

          {/* Small stacked books on right edge of lime keycap */}
          <group position={[0.44, 1.23, -0.04]} rotation={[0, -0.18, 0]}>
            {/* Bottom violet book */}
            <mesh position={[0, 0.025, 0]} castShadow>
              <boxGeometry args={[0.24, 0.042, 0.18]} />
              <meshStandardMaterial color="#6324f2" roughness={0.45} />
            </mesh>
            {/* White pages inset */}
            <mesh position={[0.008, 0.025, 0.006]}>
              <boxGeometry args={[0.22, 0.032, 0.165]} />
              <meshStandardMaterial color="#f7f5ef" roughness={0.65} />
            </mesh>
            {/* Top pink book */}
            <mesh position={[-0.01, 0.068, 0.01]} rotation={[0, 0.12, 0]} castShadow>
              <boxGeometry args={[0.22, 0.04, 0.16]} />
              <meshStandardMaterial color="#f43f8e" roughness={0.45} />
            </mesh>
            <mesh position={[-0.002, 0.068, 0.015]} rotation={[0, 0.12, 0]}>
              <boxGeometry args={[0.2, 0.03, 0.145]} />
              <meshStandardMaterial color="#f7f5ef" roughness={0.65} />
            </mesh>
          </group>

          {/* Kalva sitting on the neon-lime keycap waving warmly */}
          <group position={[0, 1.21, 0.02]} rotation={[-0.1, 0.14, 0]} scale={0.95}>
            <KalvaAvatar
              pose="contact-wave"
              lookOffset={lookOffset}
              lookOffsetRef={lookOffsetRef}
            />
          </group>
        </group>
      </group>
    </group>
  );
});

StudioStages.displayName = "StudioStages";

export default StudioStages;
