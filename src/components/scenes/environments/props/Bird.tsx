import { useCurrentFrame, useVideoConfig } from "remotion";

interface BirdProps {
  position: [number, number, number];
  color?: string;
}

const WING_LENGTH = 0.32;

/** A small distant "flying V" silhouette that flaps and drifts — driven by Remotion's frame clock like everything else. */
export function Bird({ position, color = "#2e2e2e" }: BirdProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const flap = Math.sin(t * 10) * 0.5 + 0.35;
  const bob = Math.sin(t * 2) * 0.15;
  const drift = Math.sin(t * 0.4) * 1.2;

  return (
    <group position={[position[0] + drift, position[1] + bob, position[2]]}>
      <group rotation={[0, 0, flap]}>
        <mesh position={[-WING_LENGTH / 2, 0, 0]}>
          <boxGeometry args={[WING_LENGTH, 0.04, 0.02]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
      <group rotation={[0, 0, -flap]}>
        <mesh position={[WING_LENGTH / 2, 0, 0]}>
          <boxGeometry args={[WING_LENGTH, 0.04, 0.02]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}
