"use client";

import { PerspectiveCamera } from "@react-three/drei";

interface SceneCameraProps {
  position?: [number, number, number];
  fov?: number;
}

/** Static camera for the interactive Next.js preview studio (mouse-orbit handled by <Scene interactive />). */
export function SceneCamera({ position = [0, 2, 6], fov = 50 }: SceneCameraProps) {
  return <PerspectiveCamera makeDefault position={position} fov={fov} />;
}
