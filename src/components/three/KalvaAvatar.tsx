"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export type AvatarPose =
  | "hero-sit"
  | "keyboard-sit"
  | "desk-work"
  | "craft-present"
  | "ai-present"
  | "work-showcase"
  | "path-walk"
  | "contact-wave";

export interface KalvaAvatarProps {
  pose: AvatarPose;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  walkPhase?: number;
  walkPhaseRef?: React.MutableRefObject<number>;
  lookOffset?: [number, number];
}

interface JointTarget {
  pelvisY: number;
  pelvisRotX: number;
  pelvisRotY: number;
  torsoRotX: number;
  torsoRotY: number;
  torsoRotZ: number;
  headRotX: number;
  headRotY: number;
  headRotZ: number;
  lShoulderX: number;
  lShoulderY: number;
  lShoulderZ: number;
  lElbowX: number;
  lElbowZ: number;
  rShoulderX: number;
  rShoulderY: number;
  rShoulderZ: number;
  rElbowX: number;
  rElbowZ: number;
  lHipX: number;
  lHipZ: number;
  lKneeX: number;
  lAnkleX: number;
  rHipX: number;
  rHipZ: number;
  rKneeX: number;
  rAnkleX: number;
  laptopScale: number;
  laptopY: number;
  laptopZ: number;
  laptopRotX: number;
}

const COLORS = {
  skin: "#f1c7b2",
  skinWarm: "#e6b099",
  hair: "#17181d",
  mustache: "#141418",
  brow: "#19191f",
  eyeDark: "#1a1311",
  sclera: "#faf8f4",
  lip: "#cf8b7d",
  earbud: "#7c3aed",
  earbudInner: "#5b21b6",
  blazer: "#dfd3bd",
  blazerLapel: "#e6dbc7",
  blazerShadow: "#cbbba0",
  tee: "#18181b",
  button: "#35332f",
  buttonRim: "#5b554c",
  trouser: "#dcd0b9",
  loafer: "#e4d8c3",
  loaferSole: "#3a322a",
  loaferBit: "#b89448",
  laptopShell: "#d8dce3",
  laptopDeck: "#22232b",
};

let cachedKbLidTexture: THREE.CanvasTexture | null = null;
function getKbLidTexture(): THREE.CanvasTexture {
  if (cachedKbLidTexture) return cachedKbLidTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 340);
    grad.addColorStop(0, "#e2e6ed");
    grad.addColorStop(1, "#cfd5df");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 340);

    // Subtle border
    ctx.strokeStyle = "rgba(17,17,21,0.08)";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 320);

    // Crisp violet KB badge in center
    ctx.fillStyle = "#6324f2";
    ctx.font = '800 86px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KB", 256, 174);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedKbLidTexture = tex;
  return tex;
}

let cachedLaptopScreenTex: THREE.CanvasTexture | null = null;
function getLaptopScreenTexture(): THREE.CanvasTexture {
  if (cachedLaptopScreenTex) return cachedLaptopScreenTex;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 170;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#11121a";
    ctx.fillRect(0, 0, 256, 170);
    const lines = [
      { w: 96, c: "#6324f2" },
      { w: 148, c: "#b6ff46" },
      { w: 120, c: "#2ec5e8" },
      { w: 165, c: "#e5e7eb" },
      { w: 84, c: "#f43f8e" },
      { w: 140, c: "#8b5cf6" },
    ];
    lines.forEach((l, i) => {
      ctx.fillStyle = l.c;
      ctx.fillRect(22, 24 + i * 20, l.w, 8);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedLaptopScreenTex = tex;
  return tex;
}

function buildMustacheGeometry(): THREE.BufferGeometry {
  // Symmetric curved chevron/handlebar-tapered mustache matching Kalva's photos
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.056, -0.014, -0.018),
    new THREE.Vector3(-0.036, -0.002, 0.0),
    new THREE.Vector3(-0.014, 0.005, 0.008),
    new THREE.Vector3(0, 0.003, 0.01),
    new THREE.Vector3(0.014, 0.005, 0.008),
    new THREE.Vector3(0.036, -0.002, 0.0),
    new THREE.Vector3(0.056, -0.014, -0.018),
  ]);
  const geo = new THREE.TubeGeometry(curve, 24, 0.0105, 10, false);
  // Taper the tips slightly so corners feel crisp
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const t = Math.min(1, Math.abs(x) / 0.058);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const centerY = 0.003 - t * t * 0.016;
    const scaleThickness = 1.08 - t * 0.52;
    pos.setY(i, centerY + (y - centerY) * scaleThickness * 0.78);
    pos.setZ(i, z * (1.0 - t * 0.15));
  }
  geo.computeVertexNormals();
  return geo;
}

function computePoseTargets(
  pose: AvatarPose,
  t: number,
  walkPhase: number,
  lookOffset: [number, number]
): JointTarget {
  const breath = Math.sin(t * 2.1) * 0.012;
  const idleSway = Math.sin(t * 1.1) * 0.025;
  const lookX = THREE.MathUtils.clamp(lookOffset[0], -0.25, 0.25);
  const lookY = THREE.MathUtils.clamp(lookOffset[1], -0.18, 0.18);

  const base: JointTarget = {
    pelvisY: 0.79,
    pelvisRotX: 0,
    pelvisRotY: 0,
    torsoRotX: breath,
    torsoRotY: idleSway * 0.4,
    torsoRotZ: 0,
    headRotX: -breath * 0.5 + lookY * 0.35,
    headRotY: lookX * 0.5,
    headRotZ: 0,
    lShoulderX: 0.06,
    lShoulderY: 0,
    lShoulderZ: 0.14,
    lElbowX: -0.12,
    lElbowZ: 0,
    rShoulderX: 0.06,
    rShoulderY: 0,
    rShoulderZ: -0.14,
    rElbowX: -0.12,
    rElbowZ: 0,
    lHipX: 0,
    lHipZ: 0.03,
    lKneeX: 0.04,
    lAnkleX: 0,
    rHipX: 0,
    rHipZ: -0.03,
    rKneeX: 0.04,
    rAnkleX: 0,
    laptopScale: 0.001,
    laptopY: 0.28,
    laptopZ: 0.24,
    laptopRotX: 0.06,
  };

  switch (pose) {
    case "hero-sit": {
      const typing = Math.sin(t * 6.5) * 0.04;
      return {
        ...base,
        pelvisY: 0.19,
        pelvisRotX: -0.05,
        torsoRotX: 0.16 + breath,
        headRotX: 0.22 + lookY * 0.25,
        headRotY: -0.08 + lookX * 0.35,
        lShoulderX: -0.62,
        lShoulderY: 0.18,
        lShoulderZ: 0.12,
        lElbowX: -0.82 + typing,
        rShoulderX: -0.62,
        rShoulderY: -0.18,
        rShoulderZ: -0.12,
        rElbowX: -0.82 - typing,
        lHipX: -1.42,
        lHipZ: 0.16,
        lKneeX: 1.48,
        lAnkleX: 0.12,
        rHipX: -1.42,
        rHipZ: -0.16,
        rKneeX: 1.48,
        rAnkleX: 0.12,
        laptopScale: 1,
        laptopY: 0.15,
        laptopZ: 0.33,
        laptopRotX: 0.08,
      };
    }

    case "keyboard-sit": {
      return {
        ...base,
        pelvisY: 0.19,
        pelvisRotX: -0.04,
        torsoRotX: 0.08 + breath,
        headRotX: 0.06 + lookY * 0.25,
        headRotY: 0.05 + lookX * 0.35,
        lShoulderX: -0.52,
        lShoulderY: 0.22,
        lShoulderZ: 0.12,
        lElbowX: -0.78,
        rShoulderX: -0.52,
        rShoulderY: -0.22,
        rShoulderZ: -0.12,
        rElbowX: -0.78,
        lHipX: -1.45,
        lHipZ: 0.12,
        lKneeX: 1.46,
        lAnkleX: 0.08,
        rHipX: -1.45,
        rHipZ: -0.12,
        rKneeX: 1.46,
        rAnkleX: 0.08,
        laptopScale: 0.92,
        laptopY: 0.15,
        laptopZ: 0.32,
        laptopRotX: 0.05,
      };
    }

    case "desk-work": {
      const typingL = Math.sin(t * 7.2) * 0.05;
      const typingR = Math.cos(t * 7.2) * 0.05;
      return {
        ...base,
        pelvisY: 0.18,
        torsoRotX: 0.12 + breath,
        headRotX: -0.04 + Math.sin(t * 0.8) * 0.03,
        headRotY: Math.sin(t * 0.6) * 0.06,
        lShoulderX: -0.72,
        lShoulderY: 0.12,
        lShoulderZ: 0.08,
        lElbowX: -0.72 + typingL,
        rShoulderX: -0.72,
        rShoulderY: -0.12,
        rShoulderZ: -0.08,
        rElbowX: -0.72 + typingR,
        lHipX: -1.48,
        lHipZ: 0.08,
        lKneeX: 1.48,
        lAnkleX: 0,
        rHipX: -1.48,
        rHipZ: -0.08,
        rKneeX: 1.48,
        rAnkleX: 0,
        laptopScale: 0.001,
      };
    }

    case "craft-present": {
      // Standing, right arm lifted out to viewer's left presenting the floating craft icon
      const floatHand = Math.sin(t * 2.2) * 0.04;
      return {
        ...base,
        pelvisY: 0.79,
        torsoRotY: -0.06,
        headRotY: -0.05 + lookX * 0.35,
        headRotX: lookY * 0.25,
        // Viewer's left is Kalva's right side (-X in local facing +Z)
        rShoulderX: -0.58 + floatHand,
        rShoulderY: -0.18,
        rShoulderZ: -0.82,
        rElbowX: -0.48,
        rElbowZ: -0.22,
        lShoulderX: 0.06,
        lShoulderZ: 0.14,
        lElbowX: -0.16,
        lHipZ: 0.05,
        rHipZ: -0.05,
      };
    }

    case "ai-present": {
      const floatHand = Math.sin(t * 2.5) * 0.05;
      return {
        ...base,
        pelvisY: 0.79,
        torsoRotY: -0.08,
        torsoRotX: -0.02 + breath,
        headRotY: -0.04 + lookX * 0.35,
        headRotX: -0.03 + lookY * 0.25,
        rShoulderX: -0.78 + floatHand,
        rShoulderY: -0.24,
        rShoulderZ: -0.92,
        rElbowX: -0.52,
        rElbowZ: -0.18,
        lShoulderX: 0.08,
        lShoulderZ: 0.16,
        lElbowX: -0.18,
        lHipZ: 0.06,
        rHipZ: -0.06,
      };
    }

    case "work-showcase": {
      // Standing left of center, gesturing with left arm toward the UI project frame on his left (+X)
      const gesture = Math.sin(t * 1.8) * 0.04;
      return {
        ...base,
        pelvisY: 0.79,
        torsoRotY: 0.14,
        headRotY: 0.08 + lookX * 0.3,
        headRotX: lookY * 0.25,
        lShoulderX: -0.52 + gesture,
        lShoulderY: 0.24,
        lShoulderZ: 0.78,
        lElbowX: -0.44,
        lElbowZ: 0.16,
        rShoulderX: 0.06,
        rShoulderZ: -0.14,
        rElbowX: -0.14,
        lHipZ: 0.05,
        rHipZ: -0.05,
      };
    }

    case "path-walk": {
      const s = Math.sin(walkPhase);
      const c = Math.cos(walkPhase);
      const stride = 0.56;
      const armSwing = 0.42;
      const bob = Math.abs(s) * 0.045;
      const lKnee = Math.max(0.06, -c * 0.62 + 0.18);
      const rKnee = Math.max(0.06, c * 0.62 + 0.18);

      return {
        ...base,
        pelvisY: 0.77 + bob,
        pelvisRotY: s * 0.06,
        torsoRotX: 0.08 + breath,
        torsoRotY: -s * 0.08,
        headRotX: -0.02,
        headRotY: s * 0.04,
        lHipX: s * stride,
        lHipZ: 0.03,
        lKneeX: lKnee,
        lAnkleX: -s * 0.18,
        rHipX: -s * stride,
        rHipZ: -0.03,
        rKneeX: rKnee,
        rAnkleX: s * 0.18,
        lShoulderX: -s * armSwing + 0.05,
        lShoulderZ: 0.14,
        lElbowX: -0.28 - Math.max(0, s) * 0.22,
        rShoulderX: s * armSwing + 0.05,
        rShoulderZ: -0.14,
        rElbowX: -0.28 - Math.max(0, -s) * 0.22,
      };
    }

    case "contact-wave": {
      // Sitting on neon-lime keycap, left hand resting near stacked books, right arm waving
      const wave = Math.sin(t * 4.6) * 0.34;
      return {
        ...base,
        pelvisY: 0.19,
        torsoRotX: -0.02 + breath,
        torsoRotZ: -0.04,
        headRotZ: 0.05,
        headRotY: -0.05 + lookX * 0.3,
        headRotX: lookY * 0.2,
        // Right arm raised high waving
        rShoulderX: -0.35,
        rShoulderY: 0.1,
        rShoulderZ: -2.28,
        rElbowX: -0.15,
        rElbowZ: -0.42 + wave,
        // Left arm extended gently down onto the books
        lShoulderX: -0.18,
        lShoulderZ: 0.56,
        lElbowX: -0.22,
        lElbowZ: 0.08,
        lHipX: -1.42,
        lHipZ: 0.15,
        lKneeX: 1.46,
        rHipX: -1.42,
        rHipZ: -0.15,
        rKneeX: 1.46,
      };
    }
  }
}

export const KalvaAvatar: React.FC<KalvaAvatarProps> = ({
  pose,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  walkPhase = 0,
  walkPhaseRef,
  lookOffset = [0, 0],
}) => {
  const pelvisRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const lShoulderRef = useRef<THREE.Group>(null);
  const lElbowRef = useRef<THREE.Group>(null);
  const rShoulderRef = useRef<THREE.Group>(null);
  const rElbowRef = useRef<THREE.Group>(null);

  const lHipRef = useRef<THREE.Group>(null);
  const lKneeRef = useRef<THREE.Group>(null);
  const lAnkleRef = useRef<THREE.Group>(null);
  const rHipRef = useRef<THREE.Group>(null);
  const rKneeRef = useRef<THREE.Group>(null);
  const rAnkleRef = useRef<THREE.Group>(null);

  const laptopRef = useRef<THREE.Group>(null);

  const mustacheGeo = useMemo(() => buildMustacheGeometry(), []);
  const kbLidTexture = useMemo(() => getKbLidTexture(), []);
  const laptopScreenTex = useMemo(() => getLaptopScreenTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const activeWalkPhase = walkPhaseRef ? walkPhaseRef.current : walkPhase;
    const target = computePoseTargets(pose, t, activeWalkPhase, lookOffset);
    const k = 10;

    if (pelvisRef.current) {
      pelvisRef.current.position.y = THREE.MathUtils.damp(
        pelvisRef.current.position.y,
        target.pelvisY,
        k,
        dt
      );
      pelvisRef.current.rotation.x = THREE.MathUtils.damp(
        pelvisRef.current.rotation.x,
        target.pelvisRotX,
        k,
        dt
      );
      pelvisRef.current.rotation.y = THREE.MathUtils.damp(
        pelvisRef.current.rotation.y,
        target.pelvisRotY,
        k,
        dt
      );
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.x = THREE.MathUtils.damp(
        torsoRef.current.rotation.x,
        target.torsoRotX,
        k,
        dt
      );
      torsoRef.current.rotation.y = THREE.MathUtils.damp(
        torsoRef.current.rotation.y,
        target.torsoRotY,
        k,
        dt
      );
      torsoRef.current.rotation.z = THREE.MathUtils.damp(
        torsoRef.current.rotation.z,
        target.torsoRotZ,
        k,
        dt
      );
    }

    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        target.headRotX,
        k,
        dt
      );
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        target.headRotY,
        k,
        dt
      );
      headRef.current.rotation.z = THREE.MathUtils.damp(
        headRef.current.rotation.z,
        target.headRotZ,
        k,
        dt
      );
    }

    if (lShoulderRef.current) {
      lShoulderRef.current.rotation.x = THREE.MathUtils.damp(
        lShoulderRef.current.rotation.x,
        target.lShoulderX,
        k,
        dt
      );
      lShoulderRef.current.rotation.y = THREE.MathUtils.damp(
        lShoulderRef.current.rotation.y,
        target.lShoulderY,
        k,
        dt
      );
      lShoulderRef.current.rotation.z = THREE.MathUtils.damp(
        lShoulderRef.current.rotation.z,
        target.lShoulderZ,
        k,
        dt
      );
    }
    if (lElbowRef.current) {
      lElbowRef.current.rotation.x = THREE.MathUtils.damp(
        lElbowRef.current.rotation.x,
        target.lElbowX,
        k,
        dt
      );
      lElbowRef.current.rotation.z = THREE.MathUtils.damp(
        lElbowRef.current.rotation.z,
        target.lElbowZ,
        k,
        dt
      );
    }

    if (rShoulderRef.current) {
      rShoulderRef.current.rotation.x = THREE.MathUtils.damp(
        rShoulderRef.current.rotation.x,
        target.rShoulderX,
        k,
        dt
      );
      rShoulderRef.current.rotation.y = THREE.MathUtils.damp(
        rShoulderRef.current.rotation.y,
        target.rShoulderY,
        k,
        dt
      );
      rShoulderRef.current.rotation.z = THREE.MathUtils.damp(
        rShoulderRef.current.rotation.z,
        target.rShoulderZ,
        k,
        dt
      );
    }
    if (rElbowRef.current) {
      rElbowRef.current.rotation.x = THREE.MathUtils.damp(
        rElbowRef.current.rotation.x,
        target.rElbowX,
        k,
        dt
      );
      rElbowRef.current.rotation.z = THREE.MathUtils.damp(
        rElbowRef.current.rotation.z,
        target.rElbowZ,
        k,
        dt
      );
    }

    if (lHipRef.current) {
      lHipRef.current.rotation.x = THREE.MathUtils.damp(
        lHipRef.current.rotation.x,
        target.lHipX,
        k,
        dt
      );
      lHipRef.current.rotation.z = THREE.MathUtils.damp(
        lHipRef.current.rotation.z,
        target.lHipZ,
        k,
        dt
      );
    }
    if (lKneeRef.current) {
      lKneeRef.current.rotation.x = THREE.MathUtils.damp(
        lKneeRef.current.rotation.x,
        target.lKneeX,
        k,
        dt
      );
    }
    if (lAnkleRef.current) {
      lAnkleRef.current.rotation.x = THREE.MathUtils.damp(
        lAnkleRef.current.rotation.x,
        target.lAnkleX,
        k,
        dt
      );
    }

    if (rHipRef.current) {
      rHipRef.current.rotation.x = THREE.MathUtils.damp(
        rHipRef.current.rotation.x,
        target.rHipX,
        k,
        dt
      );
      rHipRef.current.rotation.z = THREE.MathUtils.damp(
        rHipRef.current.rotation.z,
        target.rHipZ,
        k,
        dt
      );
    }
    if (rKneeRef.current) {
      rKneeRef.current.rotation.x = THREE.MathUtils.damp(
        rKneeRef.current.rotation.x,
        target.rKneeX,
        k,
        dt
      );
    }
    if (rAnkleRef.current) {
      rAnkleRef.current.rotation.x = THREE.MathUtils.damp(
        rAnkleRef.current.rotation.x,
        target.rAnkleX,
        k,
        dt
      );
    }

    if (laptopRef.current) {
      const nextScale = THREE.MathUtils.damp(
        laptopRef.current.scale.x,
        target.laptopScale,
        12,
        dt
      );
      laptopRef.current.scale.setScalar(nextScale);
      laptopRef.current.visible = nextScale > 0.02;
      laptopRef.current.position.y = THREE.MathUtils.damp(
        laptopRef.current.position.y,
        target.laptopY,
        k,
        dt
      );
      laptopRef.current.position.z = THREE.MathUtils.damp(
        laptopRef.current.position.z,
        target.laptopZ,
        k,
        dt
      );
      laptopRef.current.rotation.x = THREE.MathUtils.damp(
        laptopRef.current.rotation.x,
        target.laptopRotX,
        k,
        dt
      );
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group ref={pelvisRef} position={[0, 0.79, 0]}>
        {/* Trouser waistband / pelvic block */}
        <mesh position={[0, 0.02, 0]} scale={[1.15, 0.85, 0.85]} castShadow>
          <sphereGeometry args={[0.145, 20, 16]} />
          <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
        </mesh>

        {/* Silver KB laptop prop (active in sitting-on-keycap poses) */}
        <group ref={laptopRef} position={[0, 0.15, 0.33]} scale={0.001}>
          {/* Lower base deck */}
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.36, 0.014, 0.24]} />
            <meshStandardMaterial color={COLORS.laptopShell} roughness={0.28} metalness={0.5} />
          </mesh>
          {/* Dark keyboard inset */}
          <mesh position={[0, 0.009, 0.01]}>
            <boxGeometry args={[0.3, 0.004, 0.13]} />
            <meshStandardMaterial color={COLORS.laptopDeck} roughness={0.55} />
          </mesh>
          {/* Trackpad */}
          <mesh position={[0, 0.0085, 0.095]}>
            <boxGeometry args={[0.1, 0.003, 0.05]} />
            <meshStandardMaterial color="#b6bcc7" roughness={0.35} metalness={0.3} />
          </mesh>
          {/* Hinged Display Lid angled slightly away from Kalva so KB logo faces viewer */}
          <group position={[0, 0.006, -0.115]} rotation={[-0.3, 0, 0]}>
            <mesh position={[0, 0.115, 0]} castShadow>
              <boxGeometry args={[0.36, 0.23, 0.012]} />
              <meshStandardMaterial color={COLORS.laptopShell} roughness={0.26} metalness={0.5} />
            </mesh>
            {/* Inner glowing code screen */}
            <mesh position={[0, 0.115, -0.007]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.33, 0.2]} />
              <meshStandardMaterial
                map={laptopScreenTex}
                emissive="#1e1b4b"
                emissiveIntensity={0.4}
                roughness={0.2}
              />
            </mesh>
            {/* Back lid with crisp KB logo facing the camera */}
            <mesh position={[0, 0.115, 0.007]}>
              <planeGeometry args={[0.34, 0.21]} />
              <meshStandardMaterial map={kbLidTexture} roughness={0.26} metalness={0.4} />
            </mesh>
          </group>
        </group>

        {/* ==================== TORSO (Cream Double-Breasted Blazer) ==================== */}
        <group ref={torsoRef} position={[0, 0.05, 0]}>
          {/* Blazer main torso body */}
          <mesh position={[0, 0.22, 0]} scale={[1.28, 1.45, 0.88]} castShadow receiveShadow>
            <cylinderGeometry args={[0.138, 0.13, 0.34, 24]} />
            <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
          </mesh>

          {/* Blazer lower tailored hem/skirt */}
          <mesh position={[0, -0.02, 0.005]} scale={[1.34, 1, 0.92]} castShadow receiveShadow>
            <cylinderGeometry args={[0.138, 0.156, 0.22, 24]} />
            <meshStandardMaterial color={COLORS.blazer} roughness={0.74} />
          </mesh>

          {/* Shoulder pads / structured tailoring */}
          <mesh position={[-0.15, 0.37, 0]} scale={[1.1, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.072, 16, 14]} />
            <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
          </mesh>
          <mesh position={[0.15, 0.37, 0]} scale={[1.1, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.072, 16, 14]} />
            <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
          </mesh>

          {/* Black crew-neck inner tee visible in blazer V-opening */}
          <mesh position={[0, 0.32, 0.088]} rotation={[0.08, 0, 0]}>
            <cylinderGeometry args={[0.068, 0.042, 0.22, 18]} />
            <meshStandardMaterial color={COLORS.tee} roughness={0.85} />
          </mesh>
          {/* Crew-neck collar ring */}
          <mesh position={[0, 0.432, 0.012]} rotation={[Math.PI / 2 + 0.18, 0, 0]}>
            <torusGeometry args={[0.076, 0.016, 10, 24]} />
            <meshStandardMaterial color={COLORS.tee} roughness={0.85} />
          </mesh>

          {/* Left & Right Notched Lapels */}
          <mesh
            position={[-0.065, 0.295, 0.112]}
            rotation={[0.04, 0.12, -0.34]}
            castShadow
          >
            <boxGeometry args={[0.065, 0.24, 0.022]} />
            <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.68} />
          </mesh>
          <mesh
            position={[0.065, 0.295, 0.112]}
            rotation={[0.04, -0.12, 0.34]}
            castShadow
          >
            <boxGeometry args={[0.065, 0.24, 0.022]} />
            <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.68} />
          </mesh>
          {/* Back collar fold */}
          <mesh position={[0, 0.435, -0.02]} rotation={[0.25, 0, 0]}>
            <torusGeometry args={[0.095, 0.019, 10, 24, Math.PI * 1.15]} />
            <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.7} />
          </mesh>

          {/* Two signature dark double-breasted blazer buttons */}
          {[-0.058, 0.058].map((bx, idx) => (
            <group key={idx} position={[bx, 0.08, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.017, 0.017, 0.01, 16]} />
                <meshStandardMaterial color={COLORS.buttonRim} roughness={0.45} metalness={0.25} />
              </mesh>
              <mesh position={[0, 0.003, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.01, 16]} />
                <meshStandardMaterial color={COLORS.button} roughness={0.4} metalness={0.15} />
              </mesh>
            </group>
          ))}

          {/* Subtle blazer pocket flaps */}
          <mesh position={[-0.1, -0.025, 0.126]} rotation={[0, 0.18, 0]}>
            <boxGeometry args={[0.075, 0.018, 0.01]} />
            <meshStandardMaterial color={COLORS.blazerShadow} roughness={0.75} />
          </mesh>
          <mesh position={[0.1, -0.025, 0.126]} rotation={[0, -0.18, 0]}>
            <boxGeometry args={[0.075, 0.018, 0.01]} />
            <meshStandardMaterial color={COLORS.blazerShadow} roughness={0.75} />
          </mesh>

          {/* ==================== NECK & HEAD ==================== */}
          <group position={[0, 0.44, 0]}>
            {/* Neck */}
            <mesh position={[0, 0.055, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.068, 0.13, 18]} />
              <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
            </mesh>

            <group ref={headRef} position={[0, 0.24, 0.01]}>
              {/* Cranium + cheeks */}
              <mesh scale={[0.96, 1.06, 0.96]} castShadow receiveShadow>
                <sphereGeometry args={[0.195, 32, 28]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.6} />
              </mesh>
              {/* Soft rounded chin/jaw volume */}
              <mesh position={[0, -0.065, 0.028]} scale={[0.88, 0.78, 0.88]} castShadow>
                <sphereGeometry args={[0.162, 24, 20]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.6} />
              </mesh>

              {/* Soft cheek warmth */}
              <mesh position={[-0.098, -0.035, 0.138]} scale={[1.1, 0.72, 0.5]}>
                <sphereGeometry args={[0.034, 12, 10]} />
                <meshStandardMaterial color={COLORS.skinWarm} roughness={0.75} />
              </mesh>
              <mesh position={[0.098, -0.035, 0.138]} scale={[1.1, 0.72, 0.5]}>
                <sphereGeometry args={[0.034, 12, 10]} />
                <meshStandardMaterial color={COLORS.skinWarm} roughness={0.75} />
              </mesh>

              {/* Cute sculpted nose */}
              <mesh position={[0, -0.022, 0.186]} rotation={[0.25, 0, 0]}>
                <capsuleGeometry args={[0.016, 0.022, 8, 12]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.58} />
              </mesh>
              <mesh position={[0, -0.035, 0.195]}>
                <sphereGeometry args={[0.02, 14, 12]} />
                <meshStandardMaterial color={COLORS.skinWarm} roughness={0.6} />
              </mesh>

              {/* Eyes & Brows */}
              {[-1, 1].map((side) => (
                <group key={side} position={[side * 0.068, 0.02, 0.158]}>
                  {/* Sclera */}
                  <mesh scale={[1.18, 0.82, 0.55]}>
                    <sphereGeometry args={[0.024, 16, 14]} />
                    <meshStandardMaterial color={COLORS.sclera} roughness={0.28} />
                  </mesh>
                  {/* Dark iris/pupil */}
                  <mesh position={[0, -0.001, 0.01]} scale={[1, 1, 0.6]}>
                    <sphereGeometry args={[0.014, 16, 14]} />
                    <meshStandardMaterial color={COLORS.eyeDark} roughness={0.18} />
                  </mesh>
                  {/* Specular catchlight */}
                  <mesh position={[0.005, 0.004, 0.018]}>
                    <sphereGeometry args={[0.0035, 8, 8]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                  {/* Upper lash line */}
                  <mesh position={[0, 0.014, 0.008]} rotation={[0.1, side * -0.08, side * -0.08]}>
                    <boxGeometry args={[0.044, 0.006, 0.012]} />
                    <meshStandardMaterial color={COLORS.hair} roughness={0.7} />
                  </mesh>
                  {/* Eyebrow */}
                  <mesh
                    position={[0, 0.042, 0.01]}
                    rotation={[0, side * -0.1, side * -0.12]}
                  >
                    <capsuleGeometry args={[0.0055, 0.042, 6, 10]} />
                    <meshStandardMaterial color={COLORS.brow} roughness={0.78} />
                  </mesh>
                </group>
              ))}

              {/* Crisp Black Curved Mustache */}
              <mesh
                geometry={mustacheGeo}
                position={[0, -0.065, 0.181]}
                castShadow
              >
                <meshStandardMaterial color={COLORS.mustache} roughness={0.74} />
              </mesh>

              {/* Warm lips / calm smile */}
              <mesh position={[0, -0.095, 0.169]} scale={[1.45, 0.55, 0.65]}>
                <sphereGeometry args={[0.02, 14, 10]} />
                <meshStandardMaterial color={COLORS.lip} roughness={0.62} />
              </mesh>

              {/* Ears + Signature Purple Wireless Earbuds (#7c3aed) */}
              {[-1, 1].map((side) => (
                <group
                  key={side}
                  position={[side * 0.184, -0.008, -0.005]}
                  rotation={[0, side * 0.2, side * -0.08]}
                >
                  {/* Outer ear */}
                  <mesh scale={[0.52, 1.0, 0.72]} castShadow>
                    <sphereGeometry args={[0.04, 16, 14]} />
                    <meshStandardMaterial color={COLORS.skin} roughness={0.64} />
                  </mesh>
                  {/* Ear inner shadow */}
                  <mesh position={[side * 0.008, 0, 0.005]} scale={[0.4, 0.72, 0.5]}>
                    <sphereGeometry args={[0.026, 12, 10]} />
                    <meshStandardMaterial color={COLORS.skinWarm} roughness={0.7} />
                  </mesh>
                  {/* Purple Earbud outer bud */}
                  <mesh
                    position={[side * 0.015, -0.006, 0.008]}
                    rotation={[0, 0, Math.PI / 2]}
                    castShadow
                  >
                    <capsuleGeometry args={[0.013, 0.012, 8, 14]} />
                    <meshStandardMaterial
                      color={COLORS.earbud}
                      roughness={0.24}
                      metalness={0.18}
                    />
                  </mesh>
                  {/* Purple Earbud inner ring */}
                  <mesh
                    position={[side * 0.021, -0.006, 0.008]}
                    rotation={[0, Math.PI / 2, 0]}
                  >
                    <torusGeometry args={[0.009, 0.0025, 8, 16]} />
                    <meshStandardMaterial
                      color={COLORS.earbudInner}
                      roughness={0.22}
                      metalness={0.25}
                    />
                  </mesh>
                </group>
              ))}

              {/* ==================== WAVY MATTE-BLACK HAIR ==================== */}
              <group position={[0, 0.025, -0.01]}>
                {/* Top & back crown volume */}
                <mesh position={[0, 0.055, -0.01]} scale={[1.05, 0.96, 1.07]} castShadow>
                  <sphereGeometry args={[0.195, 28, 22]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
                {/* Upper wave volume (higher left-center wave ridge) */}
                <mesh
                  position={[-0.04, 0.135, 0.035]}
                  rotation={[0.25, 0.2, 0.28]}
                  scale={[1.15, 0.62, 1.08]}
                  castShadow
                >
                  <sphereGeometry args={[0.135, 22, 18]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
                <mesh
                  position={[0.06, 0.118, 0.02]}
                  rotation={[0.18, -0.25, -0.22]}
                  scale={[1.05, 0.58, 1.05]}
                  castShadow
                >
                  <sphereGeometry args={[0.125, 22, 18]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>

                {/* Layered back volume down to nape */}
                <mesh position={[0, -0.01, -0.095]} scale={[1.04, 1.18, 0.72]} castShadow>
                  <sphereGeometry args={[0.165, 24, 20]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.85} />
                </mesh>
                <mesh position={[0, -0.105, -0.125]} rotation={[-0.18, 0, 0]} castShadow>
                  <coneGeometry args={[0.12, 0.14, 14]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>
                {[-0.07, 0, 0.07].map((nx, i) => (
                  <mesh
                    key={i}
                    position={[nx, -0.155, -0.115]}
                    rotation={[0.28, 0, nx * -0.8]}
                    castShadow
                  >
                    <coneGeometry args={[0.042, 0.09, 10]} />
                    <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                  </mesh>
                ))}

                {/* Side sweeps behind & above ears */}
                <mesh
                  position={[-0.168, 0.02, -0.01]}
                  rotation={[0.1, 0, -0.18]}
                  scale={[0.48, 0.96, 0.92]}
                  castShadow
                >
                  <sphereGeometry args={[0.115, 18, 16]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
                <mesh
                  position={[0.168, 0.02, -0.01]}
                  rotation={[0.1, 0, 0.18]}
                  scale={[0.48, 0.96, 0.92]}
                  castShadow
                >
                  <sphereGeometry args={[0.115, 18, 16]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>

                {/* Signature parted front bangs (swooping left + comma curl onto right forehead) */}
                {/* Left sweep arching away from the part */}
                <mesh
                  position={[-0.078, 0.095, 0.118]}
                  rotation={[0.35, -0.35, 0.42]}
                  scale={[1.05, 0.46, 0.7]}
                  castShadow
                >
                  <sphereGeometry args={[0.095, 18, 14]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
                {/* Right-center comma/wave bang dipping gently onto forehead */}
                <mesh
                  position={[0.042, 0.088, 0.132]}
                  rotation={[0.42, 0.22, -0.52]}
                  scale={[0.92, 0.48, 0.65]}
                  castShadow
                >
                  <sphereGeometry args={[0.09, 18, 14]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
                {/* Tapered tip of the comma bang */}
                <mesh
                  position={[0.032, 0.048, 0.172]}
                  rotation={[0.72, 0.15, -0.45]}
                  castShadow
                >
                  <coneGeometry args={[0.026, 0.075, 12]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
                {/* Secondary smaller fringe lock on right temple */}
                <mesh
                  position={[0.115, 0.058, 0.118]}
                  rotation={[0.42, 0.55, -0.3]}
                  scale={[0.75, 0.52, 0.6]}
                  castShadow
                >
                  <sphereGeometry args={[0.072, 16, 12]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.84} />
                </mesh>
              </group>
            </group>
          </group>

          {/* ==================== LEFT ARM ==================== */}
          <group ref={lShoulderRef} position={[-0.205, 0.37, 0]}>
            {/* Upper arm (cream blazer sleeve) */}
            <mesh position={[0, -0.115, 0]} castShadow>
              <capsuleGeometry args={[0.052, 0.17, 10, 14]} />
              <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
            </mesh>
            <group ref={lElbowRef} position={[0, -0.22, 0]}>
              {/* Forearm (cream blazer sleeve) */}
              <mesh position={[0, -0.105, 0]} castShadow>
                <capsuleGeometry args={[0.046, 0.16, 10, 14]} />
                <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
              </mesh>
              {/* Wrist cuff detail */}
              <mesh position={[0, -0.195, 0]}>
                <cylinderGeometry args={[0.046, 0.046, 0.02, 14]} />
                <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.7} />
              </mesh>
              {/* Sculpted Hand */}
              <group position={[0, -0.235, 0]}>
                <mesh scale={[0.85, 1.08, 0.58]} castShadow>
                  <sphereGeometry args={[0.038, 14, 12]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
                </mesh>
                {/* Thumb */}
                <mesh position={[0.024, -0.008, 0.018]} rotation={[0.2, 0, -0.5]}>
                  <capsuleGeometry args={[0.01, 0.022, 6, 8]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
                </mesh>
                {/* Fingers */}
                <mesh position={[0, -0.042, 0]} scale={[0.92, 1.1, 0.58]}>
                  <capsuleGeometry args={[0.024, 0.026, 6, 10]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
                </mesh>
              </group>
            </group>
          </group>

          {/* ==================== RIGHT ARM ==================== */}
          <group ref={rShoulderRef} position={[0.205, 0.37, 0]}>
            {/* Upper arm (cream blazer sleeve) */}
            <mesh position={[0, -0.115, 0]} castShadow>
              <capsuleGeometry args={[0.052, 0.17, 10, 14]} />
              <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
            </mesh>
            <group ref={rElbowRef} position={[0, -0.22, 0]}>
              {/* Forearm */}
              <mesh position={[0, -0.105, 0]} castShadow>
                <capsuleGeometry args={[0.046, 0.16, 10, 14]} />
                <meshStandardMaterial color={COLORS.blazer} roughness={0.72} />
              </mesh>
              {/* Wrist cuff detail */}
              <mesh position={[0, -0.195, 0]}>
                <cylinderGeometry args={[0.046, 0.046, 0.02, 14]} />
                <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.7} />
              </mesh>
              {/* Sculpted Hand */}
              <group position={[0, -0.235, 0]}>
                <mesh scale={[0.85, 1.08, 0.58]} castShadow>
                  <sphereGeometry args={[0.038, 14, 12]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
                </mesh>
                <mesh position={[-0.024, -0.008, 0.018]} rotation={[0.2, 0, 0.5]}>
                  <capsuleGeometry args={[0.01, 0.022, 6, 8]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
                </mesh>
                <mesh position={[0, -0.042, 0]} scale={[0.92, 1.1, 0.58]}>
                  <capsuleGeometry args={[0.024, 0.026, 6, 10]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.62} />
                </mesh>
              </group>
            </group>
          </group>
        </group>

        {/* ==================== LEFT LEG (Wide-leg cream trousers + Loafer) ==================== */}
        <group ref={lHipRef} position={[-0.102, -0.02, 0]}>
          {/* Thigh (wide trouser) */}
          <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.086, 0.082, 0.36, 18]} />
            <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
          </mesh>
          <group ref={lKneeRef} position={[0, -0.36, 0]}>
            {/* Knee overlap */}
            <mesh>
              <sphereGeometry args={[0.081, 16, 12]} />
              <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
            </mesh>
            {/* Wide-leg shin */}
            <mesh position={[0, -0.175, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.08, 0.086, 0.35, 18]} />
              <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
            </mesh>
            {/* Cream Loafer with Gold Horsebit */}
            <group ref={lAnkleRef} position={[0, -0.35, 0]}>
              <mesh position={[0, -0.025, 0.038]} scale={[0.92, 0.65, 1.55]} castShadow>
                <capsuleGeometry args={[0.052, 0.05, 8, 14]} />
                <meshStandardMaterial color={COLORS.loafer} roughness={0.48} />
              </mesh>
              {/* Dark outsole */}
              <mesh position={[0, -0.056, 0.038]} scale={[0.95, 0.24, 1.58]} castShadow>
                <capsuleGeometry args={[0.052, 0.05, 6, 12]} />
                <meshStandardMaterial color={COLORS.loaferSole} roughness={0.7} />
              </mesh>
              {/* Gold horsebit clasp across vamp */}
              <mesh position={[0, 0.006, 0.048]} rotation={[0.25, 0, 0]}>
                <boxGeometry args={[0.056, 0.01, 0.014]} />
                <meshStandardMaterial color={COLORS.loaferBit} roughness={0.28} metalness={0.75} />
              </mesh>
            </group>
          </group>
        </group>

        {/* ==================== RIGHT LEG (Wide-leg cream trousers + Loafer) ==================== */}
        <group ref={rHipRef} position={[0.102, -0.02, 0]}>
          {/* Thigh */}
          <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.086, 0.082, 0.36, 18]} />
            <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
          </mesh>
          <group ref={rKneeRef} position={[0, -0.36, 0]}>
            <mesh>
              <sphereGeometry args={[0.081, 16, 12]} />
              <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
            </mesh>
            {/* Wide-leg shin */}
            <mesh position={[0, -0.175, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.08, 0.086, 0.35, 18]} />
              <meshStandardMaterial color={COLORS.trouser} roughness={0.76} />
            </mesh>
            {/* Cream Loafer with Gold Horsebit */}
            <group ref={rAnkleRef} position={[0, -0.35, 0]}>
              <mesh position={[0, -0.025, 0.038]} scale={[0.92, 0.65, 1.55]} castShadow>
                <capsuleGeometry args={[0.052, 0.05, 8, 14]} />
                <meshStandardMaterial color={COLORS.loafer} roughness={0.48} />
              </mesh>
              <mesh position={[0, -0.056, 0.038]} scale={[0.95, 0.24, 1.58]} castShadow>
                <capsuleGeometry args={[0.052, 0.05, 6, 12]} />
                <meshStandardMaterial color={COLORS.loaferSole} roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.006, 0.048]} rotation={[0.25, 0, 0]}>
                <boxGeometry args={[0.056, 0.01, 0.014]} />
                <meshStandardMaterial color={COLORS.loaferBit} roughness={0.28} metalness={0.75} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

export default KalvaAvatar;
