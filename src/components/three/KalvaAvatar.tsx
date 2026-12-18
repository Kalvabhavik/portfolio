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
  skin: "#eec6b0",
  skinShade: "#dfae96",
  hair: "#131418",
  hairHighlight: "#1d1f26",
  mustache: "#121317",
  earbud: "#866ad4",
  earbudInner: "#6145b3",
  blazer: "#dccdb5",
  blazerLapel: "#e6d8c3",
  blazerShadow: "#c4b49a",
  tee: "#17181c",
  button: "#332e27",
  buttonRim: "#6c6152",
  trouser: "#d6c7ae",
  loafer: "#dfd1ba",
  loaferSole: "#3a322a",
  loaferBit: "#c29d4c",
  laptopShell: "#d8dce3",
  laptopDeck: "#22232b",
};

let cachedFaceTexture: THREE.CanvasTexture | null = null;
function getFaceHeadTexture(): THREE.CanvasTexture {
  if (cachedFaceTexture) return cachedFaceTexture;
  const W = 1024;
  const H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // 1. Warm peachy skin base with subtle vertical studio lighting gradient
    const skinGrad = ctx.createLinearGradient(0, 0, 0, H);
    skinGrad.addColorStop(0, "#f2ceba");
    skinGrad.addColorStop(0.55, "#eec6b0");
    skinGrad.addColorStop(1, "#dfae96");
    ctx.fillStyle = skinGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Soft cheek warmth (matching Tripo GLB & reference avatar)
    [438, 586].forEach((cx) => {
      const blush = ctx.createRadialGradient(cx, 286, 4, cx, 286, 36);
      blush.addColorStop(0, "rgba(232, 138, 120, 0.34)");
      blush.addColorStop(1, "rgba(232, 138, 120, 0)");
      ctx.fillStyle = blush;
      ctx.beginPath();
      ctx.arc(cx, 286, 36, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle under-eye & nose-bridge warmth
    const noseWarm = ctx.createRadialGradient(512, 272, 2, 512, 272, 26);
    noseWarm.addColorStop(0, "rgba(218, 152, 126, 0.25)");
    noseWarm.addColorStop(1, "rgba(218, 152, 126, 0)");
    ctx.fillStyle = noseWarm;
    ctx.beginPath();
    ctx.arc(512, 272, 26, 0, Math.PI * 2);
    ctx.fill();

    // 3. Expressive Almond Eyes (smooth sclera, espresso iris, catchlights, upper lid crease)
    const drawEye = (cx: number, cy: number, flip: number) => {
      ctx.save();
      ctx.translate(cx, cy);

      // Soft ambient shadow around eye socket
      const socket = ctx.createRadialGradient(0, 0, 8, 0, 0, 34);
      socket.addColorStop(0, "rgba(195, 132, 108, 0.22)");
      socket.addColorStop(1, "rgba(195, 132, 108, 0)");
      ctx.fillStyle = socket;
      ctx.beginPath();
      ctx.ellipse(0, 0, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Almond eye clipping path
      ctx.beginPath();
      ctx.moveTo(-25, 2);
      ctx.bezierCurveTo(-14, -15, 14, -15, 25, 2);
      ctx.bezierCurveTo(14, 14, -14, 14, -25, 2);
      ctx.closePath();

      ctx.save();
      ctx.clip();

      // Warm sclera
      ctx.fillStyle = "#faf8f4";
      ctx.fillRect(-30, -20, 60, 40);

      // Upper sclera subtle lid shadow
      const lidShadow = ctx.createLinearGradient(0, -14, 0, -2);
      lidShadow.addColorStop(0, "rgba(170, 145, 135, 0.35)");
      lidShadow.addColorStop(1, "rgba(250, 248, 244, 0)");
      ctx.fillStyle = lidShadow;
      ctx.fillRect(-30, -16, 60, 14);

      // Deep rich espresso iris
      const irisGrad = ctx.createRadialGradient(0, 1, 2, 0, 1, 14);
      irisGrad.addColorStop(0, "#140b08");
      irisGrad.addColorStop(0.65, "#2b1912");
      irisGrad.addColorStop(1, "#1a0f0b");
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(flip * -1.5, 0.5, 13.5, 0, Math.PI * 2);
      ctx.fill();

      // Pupil
      ctx.fillStyle = "#090605";
      ctx.beginPath();
      ctx.arc(flip * -1.5, 0.5, 6.2, 0, Math.PI * 2);
      ctx.fill();

      // Dual glossy specular catchlights
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(5 - flip * 1.5, -4, 3.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath();
      ctx.arc(-4 - flip * 1.5, 4.5, 1.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Crisp upper lash line
      ctx.strokeStyle = "#141418";
      ctx.lineWidth = 4.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-25.5, 2.5);
      ctx.bezierCurveTo(-14, -15.5, 14, -15.5, 25.5, 2.5);
      ctx.stroke();

      // Soft lower lash contour
      ctx.strokeStyle = "rgba(92, 62, 52, 0.32)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-20, 5);
      ctx.bezierCurveTo(-10, 13.5, 10, 13.5, 20, 5);
      ctx.stroke();

      // Subtle double-eyelid crease arc
      ctx.strokeStyle = "rgba(166, 108, 86, 0.48)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-21, -11);
      ctx.bezierCurveTo(-9, -22, 9, -22, 21, -11);
      ctx.stroke();

      ctx.restore();
    };

    drawEye(460, 248, -1);
    drawEye(564, 248, 1);

    // 4. Tapered Natural Curved Eyebrows (matching Tripo GLB brow curve)
    const drawBrow = (dir: number) => {
      ctx.save();
      ctx.fillStyle = "#16171c";
      ctx.beginPath();
      if (dir < 0) {
        // Left brow
        ctx.moveTo(426, 222);
        ctx.quadraticCurveTo(458, 202, 488, 214);
        ctx.quadraticCurveTo(489, 221, 484, 223);
        ctx.quadraticCurveTo(458, 213, 427, 226);
      } else {
        // Right brow
        ctx.moveTo(598, 222);
        ctx.quadraticCurveTo(566, 202, 536, 214);
        ctx.quadraticCurveTo(535, 221, 540, 223);
        ctx.quadraticCurveTo(566, 213, 597, 226);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawBrow(-1);
    drawBrow(1);

    // 5. Warm Friendly Lips & Smile Curve (sitting right below 3D mustache)
    ctx.save();
    // Subtle philtrum/mouth shadow
    ctx.fillStyle = "rgba(176, 104, 88, 0.25)";
    ctx.beginPath();
    ctx.ellipse(512, 330, 24, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Upper lip & soft smile line
    ctx.strokeStyle = "#9c5c52";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(489, 326);
    ctx.quadraticCurveTo(512, 335, 535, 326);
    ctx.stroke();

    // Lower lip highlight cushion
    ctx.fillStyle = "rgba(214, 134, 120, 0.65)";
    ctx.beginPath();
    ctx.ellipse(512, 334, 16, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedFaceTexture = tex;
  return tex;
}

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

    ctx.strokeStyle = "rgba(17,17,21,0.08)";
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 320);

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
  // Rich sculpted handlebar/chevron mustache matching Tripo GLB & reference photos
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.072, -0.02, -0.022),
    new THREE.Vector3(-0.046, -0.002, 0.002),
    new THREE.Vector3(-0.018, 0.007, 0.012),
    new THREE.Vector3(0, 0.005, 0.014),
    new THREE.Vector3(0.018, 0.007, 0.012),
    new THREE.Vector3(0.046, -0.002, 0.002),
    new THREE.Vector3(0.072, -0.02, -0.022),
  ]);
  const geo = new THREE.TubeGeometry(curve, 28, 0.014, 12, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const t = Math.min(1, Math.abs(x) / 0.074);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const centerY = 0.005 - t * t * 0.024;
    const taper = 1.1 - t * 0.58;
    pos.setY(i, centerY + (y - centerY) * taper * 0.85);
    pos.setZ(i, z * (1.0 - t * 0.14));
  }
  geo.computeVertexNormals();
  return geo;
}

function buildCommaLockGeometry(): THREE.BufferGeometry {
  // Signature curved front comma curl dipping gently from the left part
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.032, 0.155, 0.15),
    new THREE.Vector3(0.016, 0.142, 0.215),
    new THREE.Vector3(0.042, 0.105, 0.244),
    new THREE.Vector3(0.022, 0.072, 0.248),
    new THREE.Vector3(-0.004, 0.056, 0.238),
  ]);
  const geo = new THREE.TubeGeometry(curve, 24, 0.03, 12, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp((0.155 - y) / 0.1, 0, 1);
    const taper = 1.12 - t * 0.72;
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const cx = THREE.MathUtils.lerp(0.01, -0.004, t);
    const cz = THREE.MathUtils.lerp(0.2, 0.238, t);
    pos.setX(i, cx + (x - cx) * taper);
    pos.setZ(i, cz + (z - cz) * taper * 0.72);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildVNeckTeeGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.064, 0.16);
  shape.lineTo(0.064, 0.16);
  shape.lineTo(0.046, 0.038);
  shape.lineTo(0, -0.06);
  shape.lineTo(-0.046, 0.038);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.024,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.004,
    bevelThickness: 0.004,
  });
  geo.computeVertexNormals();
  return geo;
}

function buildLapelGeometry(side: -1 | 1): THREE.BufferGeometry {
  // Tailored notched blazer lapel inspired by Tripo GLB front jacket line
  const shape = new THREE.Shape();
  const s = side;
  shape.moveTo(0, -0.13);
  shape.lineTo(s * 0.052, 0.08);
  shape.lineTo(s * 0.028, 0.092);
  shape.lineTo(s * 0.045, 0.115);
  shape.lineTo(s * 0.012, 0.145);
  shape.lineTo(s * -0.014, 0.09);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.004,
    bevelThickness: 0.004,
  });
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
  const idleSway = Math.sin(t * 1.1) * 0.022;
  const lookX = THREE.MathUtils.clamp(lookOffset[0], -0.25, 0.25);
  const lookY = THREE.MathUtils.clamp(lookOffset[1], -0.18, 0.18);

  const base: JointTarget = {
    pelvisY: 0.65,
    pelvisRotX: 0,
    pelvisRotY: 0,
    torsoRotX: breath,
    torsoRotY: idleSway * 0.4,
    torsoRotZ: 0,
    headRotX: -breath * 0.5 + lookY * 0.35,
    headRotY: lookX * 0.5,
    headRotZ: 0,
    lShoulderX: 0.04,
    lShoulderY: 0,
    lShoulderZ: -0.14,
    lElbowX: -0.1,
    lElbowZ: 0,
    rShoulderX: 0.04,
    rShoulderY: 0,
    rShoulderZ: 0.14,
    rElbowX: -0.1,
    rElbowZ: 0,
    lHipX: 0,
    lHipZ: 0.025,
    lKneeX: 0.03,
    lAnkleX: 0,
    rHipX: 0,
    rHipZ: -0.025,
    rKneeX: 0.03,
    rAnkleX: 0,
    laptopScale: 0.001,
    laptopY: 0.22,
    laptopZ: 0.22,
    laptopRotX: 0.06,
  };

  switch (pose) {
    case "hero-sit": {
      const typing = Math.sin(t * 6.5) * 0.04;
      return {
        ...base,
        pelvisY: 0.17,
        pelvisRotX: -0.05,
        torsoRotX: 0.14 + breath,
        headRotX: 0.16 + lookY * 0.25,
        headRotY: -0.06 + lookX * 0.35,
        lShoulderX: -0.62,
        lShoulderY: 0.18,
        lShoulderZ: -0.1,
        lElbowX: -0.8 + typing,
        rShoulderX: -0.62,
        rShoulderY: -0.18,
        rShoulderZ: 0.1,
        rElbowX: -0.8 - typing,
        lHipX: -1.42,
        lHipZ: 0.15,
        lKneeX: 1.48,
        lAnkleX: 0.12,
        rHipX: -1.42,
        rHipZ: -0.15,
        rKneeX: 1.48,
        rAnkleX: 0.12,
        laptopScale: 1,
        laptopY: 0.13,
        laptopZ: 0.31,
        laptopRotX: 0.08,
      };
    }

    case "keyboard-sit": {
      return {
        ...base,
        pelvisY: 0.17,
        pelvisRotX: -0.04,
        torsoRotX: 0.08 + breath,
        headRotX: 0.06 + lookY * 0.25,
        headRotY: 0.06 + lookX * 0.35,
        lShoulderX: -0.52,
        lShoulderY: 0.14,
        lShoulderZ: -0.12,
        lElbowX: -0.78,
        rShoulderX: -0.52,
        rShoulderY: -0.14,
        rShoulderZ: 0.12,
        rElbowX: -0.78,
        lHipX: -1.42,
        lHipZ: 0.15,
        lKneeX: 1.48,
        lAnkleX: 0.12,
        rHipX: -1.42,
        rHipZ: -0.15,
        rKneeX: 1.48,
        rAnkleX: 0.12,
        laptopScale: 0.92,
        laptopY: 0.13,
        laptopZ: 0.3,
        laptopRotX: 0.05,
      };
    }

    case "desk-work": {
      const typing = Math.sin(t * 7.2) * 0.05;
      return {
        ...base,
        pelvisY: 0.15,
        torsoRotX: 0.12 + breath,
        torsoRotY: Math.sin(t * 0.8) * 0.03,
        headRotX: 0.06,
        headRotY: Math.sin(t * 0.6) * 0.06,
        lShoulderX: -0.78,
        lShoulderY: 0.12,
        lShoulderZ: -0.08,
        lElbowX: -0.76 + typing,
        rShoulderX: -0.78,
        rShoulderY: -0.12,
        rShoulderZ: 0.08,
        rElbowX: -0.76 - typing,
        lHipX: -1.46,
        lHipZ: 0.12,
        lKneeX: 1.5,
        rHipX: -1.46,
        rHipZ: -0.12,
        rKneeX: 1.5,
      };
    }

    case "craft-present": {
      return {
        ...base,
        torsoRotY: -0.06 + idleSway * 0.3,
        headRotX: -0.03 + lookY * 0.25,
        headRotY: -0.04 + lookX * 0.4,
        lShoulderX: -0.42,
        lShoulderY: -0.18,
        lShoulderZ: -0.78 + Math.sin(t * 2.0) * 0.04,
        lElbowX: -0.68,
        lElbowZ: -0.12,
        rShoulderX: 0.06,
        rShoulderZ: 0.16,
        rElbowX: -0.16,
      };
    }

    case "ai-present": {
      return {
        ...base,
        torsoRotY: -0.04 + idleSway * 0.3,
        headRotX: -0.03 + lookY * 0.25,
        headRotY: -0.03 + lookX * 0.4,
        lShoulderX: -0.5,
        lShoulderY: -0.22,
        lShoulderZ: -0.72 + Math.sin(t * 1.9) * 0.04,
        lElbowX: -0.72,
        lElbowZ: -0.16,
        rShoulderX: 0.06,
        rShoulderZ: 0.15,
        rElbowX: -0.14,
      };
    }

    case "work-showcase": {
      return {
        ...base,
        torsoRotY: 0.14 + idleSway * 0.25,
        headRotY: 0.08 + lookX * 0.35,
        headRotX: lookY * 0.22,
        lShoulderX: 0.08,
        lShoulderZ: -0.15,
        lElbowX: -0.14,
        rShoulderX: -0.48,
        rShoulderY: 0.22,
        rShoulderZ: 0.72 + Math.sin(t * 1.8) * 0.035,
        rElbowX: -0.48,
        rElbowZ: 0.12,
      };
    }

    case "path-walk": {
      const stride = Math.sin(walkPhase);
      const liftL = Math.max(0, Math.sin(walkPhase)) * 0.38;
      const liftR = Math.max(0, -Math.sin(walkPhase)) * 0.38;
      return {
        ...base,
        pelvisY: 0.65 + Math.abs(Math.cos(walkPhase)) * 0.025,
        torsoRotX: 0.06 + breath,
        torsoRotY: -stride * 0.08,
        headRotX: -0.02,
        headRotY: stride * 0.03,
        lShoulderX: -stride * 0.46,
        lShoulderZ: -0.12,
        lElbowX: -0.26 - Math.max(0, -stride) * 0.22,
        rShoulderX: stride * 0.46,
        rShoulderZ: 0.12,
        rElbowX: -0.26 - Math.max(0, stride) * 0.22,
        lHipX: stride * 0.52,
        lHipZ: 0.03,
        lKneeX: liftL + 0.08,
        lAnkleX: -liftL * 0.35,
        rHipX: -stride * 0.52,
        rHipZ: -0.03,
        rKneeX: liftR + 0.08,
        rAnkleX: -liftR * 0.35,
      };
    }

    case "contact-wave": {
      const wave = Math.sin(t * 5.2) * 0.24;
      return {
        ...base,
        pelvisY: 0.17,
        pelvisRotX: -0.06,
        torsoRotX: 0.04 + breath,
        headRotX: -0.02 + lookY * 0.22,
        headRotY: -0.04 + lookX * 0.3,
        headRotZ: Math.sin(t * 2.2) * 0.035,
        lShoulderX: -0.24,
        lShoulderZ: -0.94,
        lElbowX: -1.48,
        lElbowZ: -0.26 + wave,
        rShoulderX: 0.12,
        rShoulderZ: 0.26,
        rElbowX: -0.45,
        lHipX: -1.42,
        lHipZ: 0.15,
        lKneeX: 1.48,
        rHipX: -1.42,
        rHipZ: -0.15,
        rKneeX: 1.48,
      };
    }
  }
}

function StylizedHand({ isLeft }: { isLeft: boolean }) {
  const thumbX = isLeft ? 0.024 : -0.024;
  const thumbRotZ = isLeft ? -0.48 : 0.48;
  return (
    <group position={[0, -0.175, 0]}>
      <mesh scale={[0.88, 1.0, 0.52]} castShadow>
        <sphereGeometry args={[0.033, 14, 12]} />
        <meshStandardMaterial color={COLORS.skin} roughness={0.74} />
      </mesh>
      <mesh position={[thumbX, -0.008, 0.015]} rotation={[0.18, 0, thumbRotZ]}>
        <capsuleGeometry args={[0.0085, 0.022, 6, 8]} />
        <meshStandardMaterial color={COLORS.skin} roughness={0.74} />
      </mesh>
      {[-0.018, -0.006, 0.006, 0.018].map((fx, idx) => (
        <mesh
          key={idx}
          position={[fx, -0.042, 0.002]}
          rotation={[0.06, 0, (idx - 1.5) * 0.06]}
          castShadow
        >
          <capsuleGeometry
            args={[0.0065, idx === 1 || idx === 2 ? 0.032 : 0.026, 6, 8]}
          />
          <meshStandardMaterial color={COLORS.skin} roughness={0.74} />
        </mesh>
      ))}
    </group>
  );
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

  const faceTexture = useMemo(() => getFaceHeadTexture(), []);
  const mustacheGeo = useMemo(() => buildMustacheGeometry(), []);
  const commaLockGeo = useMemo(() => buildCommaLockGeometry(), []);
  const vNeckTeeGeo = useMemo(() => buildVNeckTeeGeometry(), []);
  const leftLapelGeo = useMemo(() => buildLapelGeometry(-1), []);
  const rightLapelGeo = useMemo(() => buildLapelGeometry(1), []);
  const kbLidTexture = useMemo(() => getKbLidTexture(), []);
  const laptopScreenTex = useMemo(() => getLaptopScreenTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const activeWalkPhase = walkPhaseRef ? walkPhaseRef.current : walkPhase;
    const target = computePoseTargets(pose, t, activeWalkPhase, lookOffset);
    const k = 9;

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
      <group ref={pelvisRef} position={[0, 0.65, 0]}>
        <mesh position={[0, 0.02, 0]} scale={[1.18, 0.85, 0.86]} castShadow>
          <sphereGeometry args={[0.145, 22, 18]} />
          <meshStandardMaterial color={COLORS.trouser} roughness={0.82} />
        </mesh>

        {/* Silver KB laptop prop (sitting-on-keycap poses) */}
        <group ref={laptopRef} position={[0, 0.13, 0.31]} scale={0.001}>
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.36, 0.014, 0.24]} />
            <meshStandardMaterial
              color={COLORS.laptopShell}
              roughness={0.28}
              metalness={0.5}
            />
          </mesh>
          <mesh position={[0, 0.009, 0.01]}>
            <boxGeometry args={[0.3, 0.004, 0.13]} />
            <meshStandardMaterial color={COLORS.laptopDeck} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.0085, 0.095]}>
            <boxGeometry args={[0.1, 0.003, 0.05]} />
            <meshStandardMaterial
              color="#b6bcc7"
              roughness={0.35}
              metalness={0.3}
            />
          </mesh>
          <group position={[0, 0.006, -0.115]} rotation={[-0.3, 0, 0]}>
            <mesh position={[0, 0.115, 0]} castShadow>
              <boxGeometry args={[0.36, 0.23, 0.012]} />
              <meshStandardMaterial
                color={COLORS.laptopShell}
                roughness={0.26}
                metalness={0.5}
              />
            </mesh>
            <mesh position={[0, 0.115, -0.007]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.33, 0.2]} />
              <meshStandardMaterial
                map={laptopScreenTex}
                emissive="#1e1b4b"
                emissiveIntensity={0.4}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, 0.115, 0.007]}>
              <planeGeometry args={[0.34, 0.21]} />
              <meshStandardMaterial
                map={kbLidTexture}
                roughness={0.26}
                metalness={0.4}
              />
            </mesh>
          </group>
        </group>

        {/* ==================== TORSO (Warm Sand-Cream Double-Breasted Blazer) ==================== */}
        <group ref={torsoRef} position={[0, 0.04, 0]}>
          <mesh
            position={[0, 0.18, 0]}
            scale={[1.28, 1.18, 0.88]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.132, 0.148, 0.34, 24]} />
            <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
          </mesh>

          <mesh
            position={[0, -0.02, 0.004]}
            scale={[1.32, 0.95, 0.92]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.146, 0.16, 0.18, 24]} />
            <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
          </mesh>

          {[-0.148, 0.148].map((sx, idx) => (
            <mesh
              key={idx}
              position={[sx, 0.33, 0]}
              scale={[1.05, 0.72, 0.92]}
              castShadow
            >
              <sphereGeometry args={[0.068, 16, 14]} />
              <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
            </mesh>
          ))}

          {/* Clean V-neck black inner tee panel */}
          <mesh
            geometry={vNeckTeeGeo}
            position={[0, 0.205, 0.104]}
            rotation={[-0.08, 0, 0]}
          >
            <meshStandardMaterial color={COLORS.tee} roughness={0.88} />
          </mesh>

          {/* Sculpted notched blazer lapels */}
          <mesh
            geometry={leftLapelGeo}
            position={[-0.042, 0.245, 0.122]}
            rotation={[-0.06, -0.14, 0]}
            castShadow
          >
            <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.78} />
          </mesh>
          <mesh
            geometry={rightLapelGeo}
            position={[0.042, 0.245, 0.122]}
            rotation={[-0.06, 0.14, 0]}
            castShadow
          >
            <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.78} />
          </mesh>
          {/* Back blazer collar fold */}
          <mesh position={[0, 0.375, -0.022]} rotation={[0.28, 0, 0]}>
            <torusGeometry args={[0.088, 0.017, 10, 24, Math.PI * 1.15]} />
            <meshStandardMaterial color={COLORS.blazerLapel} roughness={0.78} />
          </mesh>

          {/* Double-breasted dark tortoiseshell buttons */}
          {[-0.058, 0.058].map((bx, idx) => (
            <group
              key={idx}
              position={[bx, 0.09, 0.138]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <mesh>
                <cylinderGeometry args={[0.017, 0.017, 0.01, 16]} />
                <meshStandardMaterial
                  color={COLORS.buttonRim}
                  roughness={0.45}
                  metalness={0.22}
                />
              </mesh>
              <mesh position={[0, 0.003, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.01, 16]} />
                <meshStandardMaterial color={COLORS.button} roughness={0.4} />
              </mesh>
            </group>
          ))}

          {/* Welt pocket flaps */}
          <mesh position={[-0.096, -0.015, 0.136]} rotation={[0, 0.18, 0]}>
            <boxGeometry args={[0.068, 0.015, 0.01]} />
            <meshStandardMaterial color={COLORS.blazerShadow} roughness={0.82} />
          </mesh>
          <mesh position={[0.096, -0.015, 0.136]} rotation={[0, -0.18, 0]}>
            <boxGeometry args={[0.068, 0.015, 0.01]} />
            <meshStandardMaterial color={COLORS.blazerShadow} roughness={0.82} />
          </mesh>

          {/* ==================== NECK & HIGH-RES PAINTED + SCULPTED HEAD ==================== */}
          <group position={[0, 0.37, 0]}>
            <mesh position={[0, 0.05, 0]} castShadow>
              <cylinderGeometry args={[0.066, 0.074, 0.12, 20]} />
              <meshStandardMaterial color={COLORS.skinShade} roughness={0.76} />
            </mesh>

            <group ref={headRef} position={[0, 0.31, 0.01]}>
              {/* Smooth UV-painted head sphere (rotated -90 deg Y so u=0.5 faces +Z) */}
              <mesh
                rotation={[0, -Math.PI / 2, 0]}
                scale={[0.96, 1.04, 1.0]}
                castShadow
                receiveShadow
              >
                <sphereGeometry args={[0.255, 48, 36]} />
                <meshStandardMaterial
                  map={faceTexture}
                  roughness={0.78}
                  metalness={0.0}
                />
              </mesh>

              {/* Soft seamless rounded lower jaw */}
              <mesh
                position={[0, -0.09, 0.025]}
                scale={[0.88, 0.72, 0.85]}
                castShadow
              >
                <sphereGeometry args={[0.195, 28, 22]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.78} />
              </mesh>

              {/* Cute 3D sculpted ski-slope nose */}
              <mesh position={[0, -0.032, 0.242]} rotation={[0.32, 0, 0]}>
                <capsuleGeometry args={[0.018, 0.02, 8, 12]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.76} />
              </mesh>
              <mesh position={[0, -0.045, 0.254]} scale={[1.15, 0.9, 0.95]}>
                <sphereGeometry args={[0.024, 14, 12]} />
                <meshStandardMaterial color={COLORS.skinShade} roughness={0.76} />
              </mesh>

              {/* Signature 3D Curved Black Mustache */}
              <mesh
                geometry={mustacheGeo}
                position={[0, -0.084, 0.238]}
                castShadow
              >
                <meshStandardMaterial color={COLORS.mustache} roughness={0.76} />
              </mesh>

              {/* Ears + Signature Lavender-Purple Wireless Earbuds */}
              {[-1, 1].map((side) => (
                <group
                  key={side}
                  position={[side * 0.244, -0.014, -0.008]}
                  rotation={[0, side * 0.2, side * -0.06]}
                >
                  <mesh scale={[0.52, 1.0, 0.72]} castShadow>
                    <sphereGeometry args={[0.052, 16, 14]} />
                    <meshStandardMaterial color={COLORS.skin} roughness={0.76} />
                  </mesh>
                  <mesh
                    position={[side * 0.01, 0, 0.005]}
                    scale={[0.38, 0.72, 0.5]}
                  >
                    <sphereGeometry args={[0.034, 12, 10]} />
                    <meshStandardMaterial
                      color={COLORS.skinShade}
                      roughness={0.78}
                    />
                  </mesh>
                  <mesh
                    position={[side * 0.02, -0.008, 0.01]}
                    rotation={[0, 0, Math.PI / 2]}
                    castShadow
                  >
                    <capsuleGeometry args={[0.016, 0.016, 8, 14]} />
                    <meshStandardMaterial
                      color={COLORS.earbud}
                      roughness={0.22}
                      metalness={0.18}
                    />
                  </mesh>
                  <mesh
                    position={[side * 0.028, -0.008, 0.01]}
                    rotation={[0, Math.PI / 2, 0]}
                  >
                    <torusGeometry args={[0.011, 0.003, 8, 16]} />
                    <meshStandardMaterial
                      color={COLORS.earbudInner}
                      roughness={0.2}
                      metalness={0.25}
                    />
                  </mesh>
                </group>
              ))}

              {/* ==================== SCULPTED LAYERED JET-BLACK HAIR (Inspired by Tripo GLB) ==================== */}
              <group position={[0, 0.062, -0.024]}>
                <mesh
                  position={[0, 0.065, -0.015]}
                  scale={[1.05, 0.88, 1.05]}
                  castShadow
                >
                  <sphereGeometry args={[0.254, 32, 24]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>

                {/* Parted wavy top ridges */}
                <mesh
                  position={[-0.075, 0.165, 0.03]}
                  rotation={[0.2, 0.2, 0.24]}
                  scale={[1.18, 0.56, 1.05]}
                  castShadow
                >
                  <sphereGeometry args={[0.165, 24, 18]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>
                <mesh
                  position={[0.075, 0.145, 0.025]}
                  rotation={[0.16, -0.22, -0.22]}
                  scale={[1.12, 0.55, 1.04]}
                  castShadow
                >
                  <sphereGeometry args={[0.155, 24, 18]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>

                {/* Layered back crown + feathered nape tips */}
                <mesh
                  position={[0, -0.015, -0.12]}
                  scale={[1.02, 1.12, 0.72]}
                  castShadow
                >
                  <sphereGeometry args={[0.225, 26, 20]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>
                {[-0.1, -0.04, 0.02, 0.08, 0.13].map((nx, i) => (
                  <mesh
                    key={i}
                    position={[nx, -0.205, -0.14]}
                    rotation={[0.32, 0, nx * -0.7]}
                    castShadow
                  >
                    <coneGeometry args={[0.042, 0.11, 10]} />
                    <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                  </mesh>
                ))}

                {/* Sleek tapered sideburns */}
                {[-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[side * 0.225, 0.01, -0.005]}
                    rotation={[0.08, 0, side * 0.16]}
                    scale={[0.45, 0.92, 0.9]}
                    castShadow
                  >
                    <sphereGeometry args={[0.14, 18, 16]} />
                    <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                  </mesh>
                ))}

                {/* Swept curtain bangs cleanly above painted eyebrows */}
                <mesh
                  position={[-0.105, 0.112, 0.185]}
                  rotation={[0.32, -0.35, 0.4]}
                  scale={[1.08, 0.42, 0.68]}
                  castShadow
                >
                  <sphereGeometry args={[0.115, 18, 14]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>
                <mesh
                  position={[0.105, 0.102, 0.185]}
                  rotation={[0.32, 0.35, -0.38]}
                  scale={[1.05, 0.42, 0.68]}
                  castShadow
                >
                  <sphereGeometry args={[0.112, 18, 14]} />
                  <meshStandardMaterial color={COLORS.hair} roughness={0.86} />
                </mesh>

                {/* Signature comma lock */}
                <mesh
                  geometry={commaLockGeo}
                  position={[0, 0, 0.024]}
                  castShadow
                >
                  <meshStandardMaterial
                    color={COLORS.hairHighlight}
                    roughness={0.84}
                  />
                </mesh>
              </group>
            </group>
          </group>

          {/* ==================== LEFT ARM ==================== */}
          <group ref={lShoulderRef} position={[-0.205, 0.32, 0]}>
            <mesh position={[0, -0.1, 0]} castShadow>
              <capsuleGeometry args={[0.052, 0.15, 10, 14]} />
              <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
            </mesh>
            <group ref={lElbowRef} position={[0, -0.195, 0]}>
              <mesh position={[0, -0.09, 0]} castShadow>
                <capsuleGeometry args={[0.047, 0.14, 10, 14]} />
                <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
              </mesh>
              <mesh position={[0, -0.165, 0]}>
                <cylinderGeometry args={[0.047, 0.047, 0.02, 14]} />
                <meshStandardMaterial
                  color={COLORS.blazerLapel}
                  roughness={0.78}
                />
              </mesh>
              <StylizedHand isLeft />
            </group>
          </group>

          {/* ==================== RIGHT ARM ==================== */}
          <group ref={rShoulderRef} position={[0.205, 0.32, 0]}>
            <mesh position={[0, -0.1, 0]} castShadow>
              <capsuleGeometry args={[0.052, 0.15, 10, 14]} />
              <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
            </mesh>
            <group ref={rElbowRef} position={[0, -0.195, 0]}>
              <mesh position={[0, -0.09, 0]} castShadow>
                <capsuleGeometry args={[0.047, 0.14, 10, 14]} />
                <meshStandardMaterial color={COLORS.blazer} roughness={0.82} />
              </mesh>
              <mesh position={[0, -0.165, 0]}>
                <cylinderGeometry args={[0.047, 0.047, 0.02, 14]} />
                <meshStandardMaterial
                  color={COLORS.blazerLapel}
                  roughness={0.78}
                />
              </mesh>
              <StylizedHand isLeft={false} />
            </group>
          </group>
        </group>

        {/* ==================== LEGS (Wide-leg cream trousers + Horsebit Loafers) ==================== */}
        {[
          {
            side: -1,
            hipRef: lHipRef,
            kneeRef: lKneeRef,
            ankleRef: lAnkleRef,
          },
          {
            side: 1,
            hipRef: rHipRef,
            kneeRef: rKneeRef,
            ankleRef: rAnkleRef,
          },
        ].map(({ side, hipRef, kneeRef, ankleRef }) => (
          <group key={side} ref={hipRef} position={[side * 0.1, -0.02, 0]}>
            <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.088, 0.084, 0.3, 18]} />
              <meshStandardMaterial color={COLORS.trouser} roughness={0.82} />
            </mesh>
            <group ref={kneeRef} position={[0, -0.3, 0]}>
              <mesh>
                <sphereGeometry args={[0.082, 16, 12]} />
                <meshStandardMaterial color={COLORS.trouser} roughness={0.82} />
              </mesh>
              <mesh position={[0, -0.145, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.082, 0.09, 0.29, 18]} />
                <meshStandardMaterial color={COLORS.trouser} roughness={0.82} />
              </mesh>
              <group ref={ankleRef} position={[0, -0.29, 0]}>
                <mesh
                  position={[0, -0.022, 0.036]}
                  scale={[0.92, 0.64, 1.52]}
                  castShadow
                >
                  <capsuleGeometry args={[0.052, 0.048, 8, 14]} />
                  <meshStandardMaterial color={COLORS.loafer} roughness={0.52} />
                </mesh>
                <mesh
                  position={[0, -0.052, 0.036]}
                  scale={[0.95, 0.24, 1.55]}
                  castShadow
                >
                  <capsuleGeometry args={[0.052, 0.048, 6, 12]} />
                  <meshStandardMaterial
                    color={COLORS.loaferSole}
                    roughness={0.74}
                  />
                </mesh>
                <mesh position={[0, 0.008, 0.046]} rotation={[0.25, 0, 0]}>
                  <boxGeometry args={[0.054, 0.01, 0.014]} />
                  <meshStandardMaterial
                    color={COLORS.loaferBit}
                    roughness={0.28}
                    metalness={0.75}
                  />
                </mesh>
              </group>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
};

export default KalvaAvatar;
