"use client";

import React, { Component, memo, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { withBasePath } from "@/lib/site";
import type { ExperienceMarkerColor, SectionId, ThemeMode } from "@/types/portfolio";
import { STAGE_X, StudioStages } from "./StudioStages";

export interface PortfolioCanvasProps {
  activeSection: SectionId;
  sectionProgress?: number; // optional continuous fallback (0..1 within active section)
  heroScrollProgressRef?: React.MutableRefObject<number>;
  heroIsPartB?: boolean;
  pathProgressRef?: React.MutableRefObject<number | undefined>;
  theme: ThemeMode;
  activeCraftIndex: number; // 0..2
  activePillarIndex: number; // 0..5
  activeWorkIndex: number; // 0..N
  activePathIndex: number; // 0..M
  pathMarkers?: ExperienceMarkerColor[];
  onSelectPathIndex?: (index: number) => void;
  onHeroKeyClick?: (letter: string, index: number) => void;
  className?: string;
}

const CANVAS_DPR: [number, number] = [1, 1.75];
const CANVAS_GL: THREE.WebGLRendererParameters = {
  antialias: true,
  alpha: true,
  powerPreference: "high-performance",
};
const CANVAS_SHADOWS = { type: THREE.PCFShadowMap };
const CANVAS_CAMERA = { position: [0, 2.08, 7.45] as [number, number, number], fov: 38, near: 0.1, far: 100 };

const DEFAULT_PATH_MARKERS: ExperienceMarkerColor[] = [
  "violet",
  "cyan",
  "pink",
  "lime",
  "violet",
];

interface CameraPreset {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

function getCameraPreset(section: SectionId, heroProgress: number): CameraPreset {
  switch (section) {
    case "hero":
      return {
        pos: [
          0,
          2.08 + heroProgress * 0.92,
          7.45 + heroProgress * 0.9,
        ],
        lookAt: [0, 0.86 - heroProgress * 0.34, 0],
      };
    case "about":
      return {
        pos: [0.22, 1.92, 6.2],
        lookAt: [0.05, 0.92, 0],
      };
    case "craft":
      return {
        pos: [0, 1.48, 5.85],
        lookAt: [0.22, 1.05, 0],
      };
    case "ai":
      return {
        pos: [0, 1.52, 6.0],
        lookAt: [0.22, 1.12, 0],
      };
    case "work":
      return {
        pos: [0, 1.38, 6.45],
        lookAt: [0, 0.98, 0],
      };
    case "path":
      return {
        pos: [0, 1.62, 6.7],
        lookAt: [0.38, 0.96, 0],
      };
    case "contact":
      return {
        pos: [0, 1.5, 6.35],
        lookAt: [0, 0.92, 0],
      };
  }
}

interface LightingPreset {
  ambientIntensity: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  keyColor: THREE.Color;
  keyIntensity: number;
  fillColor: THREE.Color;
  fillIntensity: number;
  rimColor: THREE.Color;
  rimIntensity: number;
  shadowOpacity: number;
  shadowColor: THREE.Color;
}

const LIGHTING_PRESETS: Record<ThemeMode, LightingPreset> = {
  day: {
    ambientIntensity: 0.72,
    hemiSky: new THREE.Color("#e8eff6"),
    hemiGround: new THREE.Color("#dfd7c8"),
    hemiIntensity: 0.65,
    keyColor: new THREE.Color("#fffcf5"),
    keyIntensity: 1.85,
    fillColor: new THREE.Color("#dbeafe"),
    fillIntensity: 0.55,
    rimColor: new THREE.Color("#c4b5fd"),
    rimIntensity: 0.35,
    shadowOpacity: 0.14,
    shadowColor: new THREE.Color("#1e1b2e"),
  },
  dusk: {
    ambientIntensity: 0.52,
    hemiSky: new THREE.Color("#4c3a6e"),
    hemiGround: new THREE.Color("#241c33"),
    hemiIntensity: 0.58,
    keyColor: new THREE.Color("#ffd6b0"),
    keyIntensity: 1.5,
    fillColor: new THREE.Color("#8b5cf6"),
    fillIntensity: 0.7,
    rimColor: new THREE.Color("#bef264"),
    rimIntensity: 0.55,
    shadowOpacity: 0.24,
    shadowColor: new THREE.Color("#0b0714"),
  },
  night: {
    ambientIntensity: 0.4,
    hemiSky: new THREE.Color("#1e293b"),
    hemiGround: new THREE.Color("#0f101a"),
    hemiIntensity: 0.5,
    keyColor: new THREE.Color("#e2e8f0"),
    keyIntensity: 1.32,
    fillColor: new THREE.Color("#7c3aed"),
    fillIntensity: 0.85,
    rimColor: new THREE.Color("#b6ff46"),
    rimIntensity: 0.62,
    shadowOpacity: 0.34,
    shadowColor: new THREE.Color("#04040a"),
  },
};

interface StudioRigProps {
  activeSection: SectionId;
  theme: ThemeMode;
  heroScrollProgress: number;
  heroScrollProgressRef?: React.MutableRefObject<number>;
  lookOffsetRef: React.MutableRefObject<[number, number]>;
}

const StudioLightingAndCamera: React.FC<StudioRigProps> = ({
  activeSection,
  theme,
  heroScrollProgress,
  heroScrollProgressRef,
  lookOffsetRef,
}) => {
  const lookTargetRef = useRef(new THREE.Vector3(STAGE_X[activeSection], 0.86, 0));

  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const shadowMatRef = useRef<THREE.ShadowMaterial>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const cam = state.camera;

    const liveHeroProgress =
      activeSection === "hero"
        ? heroScrollProgressRef
          ? heroScrollProgressRef.current
          : heroScrollProgress
        : 0;
    const lookOffset = lookOffsetRef.current;

    // Responsive continuous camera glide directly toward STAGE_X[activeSection]
    const stageX = STAGE_X[activeSection];
    const preset = getCameraPreset(activeSection, liveHeroProgress);
    const parallaxX = activeSection === "about" ? 0 : lookOffset[0] * 0.18;
    const parallaxY = activeSection === "about" ? 0 : -lookOffset[1] * 0.1;

    cam.position.x = THREE.MathUtils.damp(
      cam.position.x,
      stageX + preset.pos[0] + parallaxX,
      13.5,
      dt
    );
    cam.position.y = THREE.MathUtils.damp(
      cam.position.y,
      preset.pos[1] + parallaxY,
      11.5,
      dt
    );
    cam.position.z = THREE.MathUtils.damp(cam.position.z, preset.pos[2], 11.5, dt);

    lookTargetRef.current.x = THREE.MathUtils.damp(
      lookTargetRef.current.x,
      stageX + preset.lookAt[0],
      13.5,
      dt
    );
    lookTargetRef.current.y = THREE.MathUtils.damp(
      lookTargetRef.current.y,
      preset.lookAt[1],
      11.5,
      dt
    );
    lookTargetRef.current.z = THREE.MathUtils.damp(
      lookTargetRef.current.z,
      preset.lookAt[2],
      11.5,
      dt
    );
    cam.lookAt(lookTargetRef.current);

    // Keep studio lights & shadow frustum riding smoothly with the camera anchor
    const lightAnchorX = lookTargetRef.current.x;
    if (keyLightRef.current) {
      keyLightRef.current.position.x = lightAnchorX + 5.5;
      keyLightRef.current.target.position.set(lightAnchorX, 0.6, 0);
      keyLightRef.current.target.updateMatrixWorld();
    }
    if (fillLightRef.current) {
      fillLightRef.current.position.x = lightAnchorX - 6;
    }
    if (rimLightRef.current) {
      rimLightRef.current.position.x = lightAnchorX - 2;
    }

    // Adaptive Day/Dusk/Night lighting damping
    const lp = LIGHTING_PRESETS[theme];
    const lk = 6;
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.damp(
        ambientRef.current.intensity,
        lp.ambientIntensity,
        lk,
        dt
      );
    }
    if (hemiRef.current) {
      hemiRef.current.intensity = THREE.MathUtils.damp(
        hemiRef.current.intensity,
        lp.hemiIntensity,
        lk,
        dt
      );
      hemiRef.current.color.lerp(lp.hemiSky, 1 - Math.exp(-lk * dt));
      hemiRef.current.groundColor.lerp(lp.hemiGround, 1 - Math.exp(-lk * dt));
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.damp(
        keyLightRef.current.intensity,
        lp.keyIntensity,
        lk,
        dt
      );
      keyLightRef.current.color.lerp(lp.keyColor, 1 - Math.exp(-lk * dt));
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.damp(
        fillLightRef.current.intensity,
        lp.fillIntensity,
        lk,
        dt
      );
      fillLightRef.current.color.lerp(lp.fillColor, 1 - Math.exp(-lk * dt));
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.damp(
        rimLightRef.current.intensity,
        lp.rimIntensity,
        lk,
        dt
      );
      rimLightRef.current.color.lerp(lp.rimColor, 1 - Math.exp(-lk * dt));
    }
    if (shadowMatRef.current) {
      shadowMatRef.current.opacity = THREE.MathUtils.damp(
        shadowMatRef.current.opacity,
        lp.shadowOpacity,
        lk,
        dt
      );
      shadowMatRef.current.color.lerp(lp.shadowColor, 1 - Math.exp(-lk * dt));
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.72} />
      <hemisphereLight ref={hemiRef} args={["#e8eff6", "#dfd7c8", 0.65]} />
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 8.5, 6.2]}
        intensity={1.85}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <directionalLight
        ref={fillLightRef}
        position={[-6, 4.5, 4]}
        intensity={0.55}
        color="#dbeafe"
      />
      <directionalLight
        ref={rimLightRef}
        position={[-2, 5, -6]}
        intensity={0.35}
        color="#c4b5fd"
      />

      {/* Transparent studio shadow catcher spanning all studio stages */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[72, -0.002, 0]} receiveShadow>
        <planeGeometry args={[240, 64]} />
        <shadowMaterial ref={shadowMatRef} transparent opacity={0.14} color="#1e1b2e" />
      </mesh>
    </>
  );
};

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

function getWebGLSnapshot(): boolean {
  try {
    if (!window.WebGLRenderingContext) return false;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function getWebGLServerSnapshot(): boolean {
  return true;
}

export const PortfolioCanvas: React.FC<PortfolioCanvasProps> = memo(({
  activeSection,
  sectionProgress = 0,
  heroScrollProgressRef,
  heroIsPartB,
  pathProgressRef,
  theme,
  activeCraftIndex,
  activePillarIndex,
  activeWorkIndex,
  activePathIndex,
  pathMarkers = DEFAULT_PATH_MARKERS,
  onSelectPathIndex,
  onHeroKeyClick,
  className = "",
}) => {
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    getWebGLSnapshot,
    getWebGLServerSnapshot
  );
  const [isDraggingDesk, setIsDraggingDesk] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const lookOffsetRef = useRef<[number, number]>([0, 0]);
  const deskRotationRef = useRef(0.58);
  const dragStartRef = useRef<{ x: number; startRot: number } | null>(null);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const contextHandlersRef = useRef<{
    lost: (e: Event) => void;
    restored: () => void;
  } | null>(null);

  useEffect(() => {
    return () => {
      const el = canvasElRef.current;
      const handlers = contextHandlersRef.current;
      if (el && handlers) {
        el.removeEventListener("webglcontextlost", handlers.lost);
        el.removeEventListener("webglcontextrestored", handlers.restored);
      }
      canvasElRef.current = null;
      contextHandlersRef.current = null;
    };
  }, []);

  // Reset desk rotation smoothly to signature 3/4 rear-left angle when entering About
  useEffect(() => {
    if (activeSection === "about") {
      deskRotationRef.current = 0.58;
    }
  }, [activeSection]);

  const clampedProgress = THREE.MathUtils.clamp(sectionProgress, 0, 1);
  const heroScrollProgress = activeSection === "hero" ? clampedProgress : 0;

  // Allow smooth continuous scroll scrubbing on Path when sectionProgress stays aligned with activePathIndex,
  // while immediately honoring discrete activePathIndex jumps.
  const pathProgress = useMemo(() => {
    if (activeSection !== "path") return undefined;
    const maxIdx = Math.max(1, pathMarkers.length - 1);
    const continuousIdx = clampedProgress * maxIdx;
    return Math.abs(continuousIdx - activePathIndex) <= 0.65
      ? clampedProgress
      : undefined;
  }, [activeSection, activePathIndex, clampedProgress, pathMarkers.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const w = typeof window !== "undefined" ? window.innerWidth || 1 : 1;
    const h = typeof window !== "undefined" ? window.innerHeight || 1 : 1;
    const nx = (e.clientX / w) * 2 - 1;
    const ny = (e.clientY / h) * 2 - 1;
    lookOffsetRef.current[0] = nx * 0.25;
    lookOffsetRef.current[1] = ny * 0.18;

    if (activeSection === "about" && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      deskRotationRef.current = dragStartRef.current.startRot + dx * 0.009;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeSection !== "about") return;
    setIsDraggingDesk(true);
    dragStartRef.current = { x: e.clientX, startRot: deskRotationRef.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    dragStartRef.current = null;
    setIsDraggingDesk(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const fallbackView = (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      aria-label="3D Studio Fallback Portrait"
    >
      <div className="relative flex flex-col items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--card-elevated)] p-6 shadow-[var(--shadow-card)] backdrop-blur-md">
        <Image
          src={withBasePath("/images/avatar/avatar-three-quarter.jpg")}
          alt="Kalva Bhavik 3D Avatar"
          width={224}
          height={224}
          className="h-56 w-auto rounded-2xl object-cover"
        />
        <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          Studio 3D Fallback View
        </span>
      </div>
    </div>
  );

  if (!webglReady) {
    return fallbackView;
  }

  const cursorClass =
    activeSection === "about"
      ? isDraggingDesk
        ? "cursor-grabbing"
        : "cursor-grab"
      : "cursor-default";

  return (
    <CanvasErrorBoundary fallback={fallbackView}>
      <div
        className={`relative h-full w-full select-none touch-pan-y ${cursorClass} ${className}`}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => {
          if (activeSection === "about") {
            deskRotationRef.current = 0.58;
          }
        }}
      >
        <div
          className={
            contextLost
              ? "pointer-events-none absolute inset-0 opacity-0"
              : "h-full w-full"
          }
        >
          <Canvas
            shadows={CANVAS_SHADOWS}
            dpr={CANVAS_DPR}
            gl={CANVAS_GL}
            camera={CANVAS_CAMERA}
            onCreated={({ gl }) => {
              const domElement = gl.domElement;
              const prevEl = canvasElRef.current;
              const prevHandlers = contextHandlersRef.current;
              if (prevEl && prevHandlers) {
                prevEl.removeEventListener("webglcontextlost", prevHandlers.lost);
                prevEl.removeEventListener("webglcontextrestored", prevHandlers.restored);
              }
              const lost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
              };
              const restored = () => {
                setContextLost(false);
              };
              domElement.addEventListener("webglcontextlost", lost, false);
              domElement.addEventListener("webglcontextrestored", restored, false);
              canvasElRef.current = domElement;
              contextHandlersRef.current = { lost, restored };
            }}
          >
            <StudioLightingAndCamera
              activeSection={activeSection}
              theme={theme}
              heroScrollProgress={heroScrollProgress}
              heroScrollProgressRef={heroScrollProgressRef}
              lookOffsetRef={lookOffsetRef}
            />
            <StudioStages
              activeSection={activeSection}
              theme={theme}
              heroScrollProgress={heroScrollProgress}
              heroScrollProgressRef={heroScrollProgressRef}
              heroIsPartB={heroIsPartB}
              activeCraftIndex={activeCraftIndex}
              activePillarIndex={activePillarIndex}
              activeWorkIndex={activeWorkIndex}
              pathIndex={activePathIndex}
              pathProgress={pathProgress}
              pathProgressRef={pathProgressRef}
              pathMarkers={pathMarkers}
              deskRotationRef={deskRotationRef}
              lookOffsetRef={lookOffsetRef}
              onSelectPathIndex={onSelectPathIndex}
              onHeroKeyClick={onHeroKeyClick}
            />
          </Canvas>
        </div>
        {contextLost && (
          <div className="absolute inset-0 z-10">{fallbackView}</div>
        )}
      </div>
    </CanvasErrorBoundary>
  );
});

PortfolioCanvas.displayName = "PortfolioCanvas";

export default PortfolioCanvas;
