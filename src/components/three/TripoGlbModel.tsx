"use client";

import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export interface TripoGlbModelProps {
  url: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  onLoaded?: (scene: THREE.Group) => void;
  onError?: (err: unknown) => void;
}

/**
 * Loads an exported Tripo Studio GLB asset from /public/models/*.glb via Three.js GLTFLoader,
 * enabling cast/receive shadows on all mesh children.
 */
export const TripoGlbModel: React.FC<TripoGlbModelProps> = ({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  onLoaded,
  onError,
}) => {
  const [scene, setScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        if (!active) return;
        gltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        setScene(gltf.scene);
        onLoaded?.(gltf.scene);
      },
      undefined,
      (err) => {
        if (!active) return;
        onError?.(err);
      }
    );
    return () => {
      active = false;
    };
  }, [url, onLoaded, onError]);

  if (!scene) return null;

  return (
    <primitive
      object={scene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};

export default TripoGlbModel;
