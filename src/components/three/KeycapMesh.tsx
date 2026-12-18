"use client";

import React, { memo, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, ThreeEvent } from "@react-three/fiber";

const DEFAULT_VEC3: [number, number, number] = [0, 0, 0];

export type KeycapVariant = "violet" | "lime" | "dark" | "cream";

export interface KeycapMeshProps {
  label?: string;
  variant?: KeycapVariant;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  interactive?: boolean;
  pressed?: boolean;
  onClick?: () => void;
}

interface VariantPalette {
  body: string;
  collar: string;
  legend: string;
  topTint: string;
  roughness: number;
  metalness: number;
}

const VARIANT_PALETTES: Record<KeycapVariant, VariantPalette> = {
  violet: {
    body: "#6324f2",
    collar: "#3d1499",
    legend: "#ffffff",
    topTint: "#6b2cf5",
    roughness: 0.34,
    metalness: 0.06,
  },
  lime: {
    body: "#b6ff46",
    collar: "#7eb821",
    legend: "#111115",
    topTint: "#bdfc56",
    roughness: 0.36,
    metalness: 0.04,
  },
  dark: {
    body: "#151519",
    collar: "#09090d",
    legend: "#f4f4f8",
    topTint: "#1a1a20",
    roughness: 0.4,
    metalness: 0.08,
  },
  cream: {
    body: "#f3efe4",
    collar: "#c6c0b2",
    legend: "#18181d",
    topTint: "#f5f1e7",
    roughness: 0.42,
    metalness: 0.04,
  },
};

const textureCache = new Map<string, THREE.CanvasTexture>();

function getLegendTexture(variant: KeycapVariant, label: string): THREE.CanvasTexture {
  const key = `${variant}::${label}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const palette = VARIANT_PALETTES[variant];
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Subtle satin radial highlight across the keycap top dish
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.44,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.65
    );
    grad.addColorStop(0, palette.topTint);
    grad.addColorStop(1, palette.body);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    if (label.trim().length > 0) {
      ctx.fillStyle = palette.legend;
      const fontSize = label.length > 2 ? 150 : label.length === 2 ? 200 : 250;
      ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, size * 0.5, size * 0.52);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

/**
 * Generates a rounded-rectangle perimeter in 2D (XZ plane coordinates).
 */
function sampleRoundedRectPoints(
  halfW: number,
  halfD: number,
  radius: number,
  segmentsPerCorner = 6
): Array<[number, number]> {
  const r = Math.min(radius, halfW * 0.9, halfD * 0.9);
  const pts: Array<[number, number]> = [];
  const corners: Array<{ cx: number; cz: number; startAngle: number }> = [
    { cx: halfW - r, cz: halfD - r, startAngle: 0 },
    { cx: -(halfW - r), cz: halfD - r, startAngle: Math.PI * 0.5 },
    { cx: -(halfW - r), cz: -(halfD - r), startAngle: Math.PI },
    { cx: halfW - r, cz: -(halfD - r), startAngle: Math.PI * 1.5 },
  ];

  for (const corner of corners) {
    for (let i = 0; i <= segmentsPerCorner; i++) {
      const a = corner.startAngle + (i / segmentsPerCorner) * (Math.PI * 0.5);
      pts.push([corner.cx + Math.cos(a) * r, corner.cz + Math.sin(a) * r]);
    }
  }
  return pts;
}

let sharedKeycapBodyGeo: THREE.BufferGeometry | null = null;
let sharedKeycapCollarGeo: THREE.BufferGeometry | null = null;
let sharedKeycapTopGeo: THREE.BufferGeometry | null = null;

function buildKeycapGeometries(): {
  body: THREE.BufferGeometry;
  collar: THREE.BufferGeometry;
  top: THREE.BufferGeometry;
} {
  if (sharedKeycapBodyGeo && sharedKeycapCollarGeo && sharedKeycapTopGeo) {
    return {
      body: sharedKeycapBodyGeo,
      collar: sharedKeycapCollarGeo,
      top: sharedKeycapTopGeo,
    };
  }

  // 1. Sculpted tapered frustum body (y from 0.08 to 0.62)
  const rings: Array<{ y: number; hw: number; hd: number; r: number }> = [
    { y: 0.075, hw: 0.495, hd: 0.495, r: 0.105 },
    { y: 0.10, hw: 0.525, hd: 0.525, r: 0.115 },
    { y: 0.15, hw: 0.52, hd: 0.52, r: 0.115 },
    { y: 0.28, hw: 0.475, hd: 0.475, r: 0.108 },
    { y: 0.44, hw: 0.422, hd: 0.422, r: 0.098 },
    { y: 0.56, hw: 0.376, hd: 0.376, r: 0.09 },
    { y: 0.605, hw: 0.352, hd: 0.352, r: 0.084 },
    { y: 0.62, hw: 0.325, hd: 0.325, r: 0.076 },
  ];

  const sampledRings = rings.map((ring) => ({
    y: ring.y,
    pts: sampleRoundedRectPoints(ring.hw, ring.hd, ring.r, 6),
  }));

  const ringLen = sampledRings[0].pts.length;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let r = 0; r < sampledRings.length; r++) {
    const ring = sampledRings[r];
    for (let i = 0; i < ringLen; i++) {
      const [x, z] = ring.pts[i];
      positions.push(x, ring.y, z);
    }
  }

  for (let r = 0; r < sampledRings.length - 1; r++) {
    const rowA = r * ringLen;
    const rowB = (r + 1) * ringLen;
    for (let i = 0; i < ringLen; i++) {
      const next = (i + 1) % ringLen;
      const a = rowA + i;
      const b = rowA + next;
      const c = rowB + next;
      const d = rowB + i;
      // Outward winding
      indices.push(a, d, c);
      indices.push(a, c, b);
    }
  }

  // Close bottom of body skirt
  const bottomCenterIdx = positions.length / 3;
  positions.push(0, sampledRings[0].y, 0);
  for (let i = 0; i < ringLen; i++) {
    const next = (i + 1) % ringLen;
    indices.push(bottomCenterIdx, i, next);
  }

  // Close top shoulder plateau under the legend plate
  const topRingStart = (sampledRings.length - 1) * ringLen;
  const topCenterIdx = positions.length / 3;
  positions.push(0, 0.616, 0);
  for (let i = 0; i < ringLen; i++) {
    const next = (i + 1) % ringLen;
    indices.push(topCenterIdx, topRingStart + next, topRingStart + i);
  }

  const bodyGeo = new THREE.BufferGeometry();
  bodyGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  bodyGeo.setIndex(indices);
  bodyGeo.computeVertexNormals();

  // 2. Stepped base collar (y from 0.0 to 0.09)
  const collarShape = new THREE.Shape();
  const chw = 0.455;
  const cr = 0.09;
  collarShape.moveTo(-chw + cr, -chw);
  collarShape.lineTo(chw - cr, -chw);
  collarShape.quadraticCurveTo(chw, -chw, chw, -chw + cr);
  collarShape.lineTo(chw, chw - cr);
  collarShape.quadraticCurveTo(chw, chw, chw - cr, chw);
  collarShape.lineTo(-chw + cr, chw);
  collarShape.quadraticCurveTo(-chw, chw, -chw, chw - cr);
  collarShape.lineTo(-chw, -chw + cr);
  collarShape.quadraticCurveTo(-chw, -chw, -chw + cr, -chw);

  const collarGeo = new THREE.ExtrudeGeometry(collarShape, {
    depth: 0.085,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  });
  collarGeo.rotateX(-Math.PI / 2);
  collarGeo.translate(0, 0.015, 0);
  collarGeo.computeVertexNormals();

  // 3. Top plateau rounded-square face with normalized [0,1] UVs for crisp legend
  const topShape = new THREE.Shape();
  const thw = 0.326;
  const tr = 0.076;
  topShape.moveTo(-thw + tr, -thw);
  topShape.lineTo(thw - tr, -thw);
  topShape.quadraticCurveTo(thw, -thw, thw, -thw + tr);
  topShape.lineTo(thw, thw - tr);
  topShape.quadraticCurveTo(thw, thw, thw - tr, thw);
  topShape.lineTo(-thw + tr, thw);
  topShape.quadraticCurveTo(-thw, thw, -thw, thw - tr);
  topShape.lineTo(-thw, -thw + tr);
  topShape.quadraticCurveTo(-thw, -thw, -thw + tr, -thw);

  const topGeo = new THREE.ShapeGeometry(topShape, 8);
  topGeo.rotateX(-Math.PI / 2);
  const posAttr = topGeo.attributes.position;
  const uvArray = new Float32Array(posAttr.count * 2);
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    // Subtle ergonomic concave dish on the top plate
    const r2 = (x * x + z * z) / (thw * thw);
    posAttr.setY(i, 0.621 - 0.008 * Math.max(0, 1 - r2));
    uvArray[i * 2] = (x + thw) / (2 * thw);
    uvArray[i * 2 + 1] = 1 - (z + thw) / (2 * thw);
  }
  topGeo.setAttribute("uv", new THREE.BufferAttribute(uvArray, 2));
  topGeo.computeVertexNormals();

  sharedKeycapBodyGeo = bodyGeo;
  sharedKeycapCollarGeo = collarGeo;
  sharedKeycapTopGeo = topGeo;

  return { body: bodyGeo, collar: collarGeo, top: topGeo };
}

export const KeycapMesh: React.FC<KeycapMeshProps> = memo(({
  label = "",
  variant = "cream",
  position = DEFAULT_VEC3,
  rotation = DEFAULT_VEC3,
  scale = 1,
  castShadow = true,
  receiveShadow = true,
  interactive = false,
  pressed = false,
  onClick,
}) => {
  const innerRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const clickPulseRef = useRef(0);

  const { body, collar, top } = useMemo(() => buildKeycapGeometries(), []);
  const palette = VARIANT_PALETTES[variant];
  const legendTexture = useMemo(() => getLegendTexture(variant, label), [variant, label]);

  useFrame((_, delta) => {
    if (!innerRef.current) return;
    const dt = Math.min(delta, 0.1);
    const targetY =
      pressed || clickPulseRef.current > 0.05 ? -0.08 : hovered && interactive ? 0.03 : 0;
    innerRef.current.position.y = THREE.MathUtils.damp(innerRef.current.position.y, targetY, 14, dt);
    if (clickPulseRef.current > 0) {
      clickPulseRef.current = Math.max(0, clickPulseRef.current - dt * 4);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    setHovered(true);
    if (typeof document !== "undefined") {
      document.body.style.cursor = "pointer";
    }
  };

  const handlePointerOut = () => {
    if (!interactive) return;
    setHovered(false);
    if (typeof document !== "undefined") {
      document.body.style.cursor = "auto";
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!interactive && !onClick) return;
    e.stopPropagation();
    clickPulseRef.current = 1;
    onClick?.();
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group
        ref={innerRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Base mechanical switch collar */}
        <mesh geometry={collar} castShadow={castShadow} receiveShadow={receiveShadow}>
          <meshStandardMaterial
            color={palette.collar}
            roughness={palette.roughness + 0.14}
            metalness={palette.metalness}
          />
        </mesh>

        {/* Sculpted tapered keycap body */}
        <mesh geometry={body} castShadow={castShadow} receiveShadow={receiveShadow}>
          <meshStandardMaterial
            color={palette.body}
            roughness={palette.roughness}
            metalness={palette.metalness}
          />
        </mesh>

        {/* Crisp top legend plate */}
        <mesh geometry={top} receiveShadow={receiveShadow}>
          <meshStandardMaterial
            map={legendTexture}
            roughness={palette.roughness}
            metalness={palette.metalness}
            polygonOffset
            polygonOffsetFactor={-1}
          />
        </mesh>
      </group>
    </group>
  );
});

KeycapMesh.displayName = "KeycapMesh";

export default KeycapMesh;
