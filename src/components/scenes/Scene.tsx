"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { ReactNode } from "react";

interface SceneProps {
  children: ReactNode;
  background?: string;
  /** Enable mouse-orbit camera — only for interactive preview, never during Remotion render. */
  interactive?: boolean;
}

export function Scene({ children, background = "#87ceeb", interactive = false }: SceneProps) {
  return (
    <Canvas shadows camera={{ position: [0, 2, 6], fov: 50 }}>
      <color attach="background" args={[background]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#d9c9a3" />
      </mesh>
      {children}
      {interactive && <OrbitControls target={[0, 1.2, 0]} />}
    </Canvas>
  );
}
