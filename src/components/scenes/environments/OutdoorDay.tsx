import { Rock } from "./props/Rock";
import { Tree } from "./props/Tree";
import { Bush } from "./props/Bush";
import { Bird } from "./props/Bird";

const ROCKS: Array<{ position: [number, number, number]; scale: number; rotationY: number }> = [
  { position: [-4.2, 0.2, -2.5], scale: 1, rotationY: 0.4 },
  { position: [3.6, 0.15, -3], scale: 0.7, rotationY: 1.1 },
  { position: [-2.4, 0.12, -4], scale: 0.5, rotationY: 2.2 },
];

const TREES: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-6, 0, -5], scale: 1.3 },
  { position: [5.5, 0, -6], scale: 1.6 },
  { position: [7.2, 0, -4], scale: 1 },
  { position: [-7.5, 0, -3.5], scale: 0.9 },
];

const BUSHES: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-3, 0, -1.8], scale: 1 },
  { position: [2.8, 0, -2.2], scale: 0.8 },
  { position: [4.6, 0, -1.5], scale: 0.6 },
];

export function OutdoorDay() {
  return (
    <>
      <color attach="background" args={["#8ecbe8"]} />
      <hemisphereLight args={["#bfe3ff", "#3f8f4f", 0.6]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#5fae5f" roughness={0.95} />
      </mesh>
      {ROCKS.map((rock, i) => (
        <Rock key={i} {...rock} />
      ))}
      {TREES.map((tree, i) => (
        <Tree key={i} {...tree} />
      ))}
      {BUSHES.map((bush, i) => (
        <Bush key={i} {...bush} />
      ))}
      <Bird position={[-2.5, 2.5, -3.5]} color="#e2543f" />
      <Bird position={[3.2, 2.7, -4.5]} color="#f2c14e" />
    </>
  );
}
