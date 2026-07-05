import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import type { ReactNode } from "react";

interface RemotionSceneProps {
  children: ReactNode;
  background?: string;
}

/** Three.js scene driven by Remotion's frame clock (not real time) — safe to render frame-by-frame. */
export function RemotionScene({ children, background = "#87ceeb" }: RemotionSceneProps) {
  const { width, height } = useVideoConfig();

  return (
    <ThreeCanvas
      width={width}
      height={height}
      shadows
      camera={{ position: [0, 2, 6], fov: 50 }}
    >
      <color attach="background" args={[background]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#d9c9a3" />
      </mesh>
      {children}
    </ThreeCanvas>
  );
}
