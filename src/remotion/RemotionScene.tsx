import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import type { ReactNode } from "react";
import { ENVIRONMENTS, type EnvironmentTheme } from "@/components/scenes/environments";

interface RemotionSceneProps {
  children: ReactNode;
  environment: EnvironmentTheme;
}

const KEY_LIGHT: Record<EnvironmentTheme, { color: string; intensity: number }> = {
  "home-room": { color: "#fff1d6", intensity: 1.1 },
  "outdoor-day": { color: "#fffbe6", intensity: 1.3 },
  "outdoor-night": { color: "#7c8fd6", intensity: 0.5 },
};

/** Three.js scene driven by Remotion's frame clock (not real time) — safe to render frame-by-frame. */
export function RemotionScene({ children, environment }: RemotionSceneProps) {
  const { width, height } = useVideoConfig();
  const EnvironmentBackdrop = ENVIRONMENTS[environment];
  const keyLight = KEY_LIGHT[environment];

  return (
    <ThreeCanvas width={width} height={height} shadows camera={{ position: [0, 2, 6], fov: 50 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={keyLight.intensity} color={keyLight.color} castShadow />
      <EnvironmentBackdrop />
      {children}
    </ThreeCanvas>
  );
}
