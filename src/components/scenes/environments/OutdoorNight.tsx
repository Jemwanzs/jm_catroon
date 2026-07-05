import { Tree } from "./props/Tree";

const TREES: Array<{ position: [number, number, number]; scale: number }> = [
  { position: [-5.5, 0, -4], scale: 1.2 },
  { position: [5, 0, -5], scale: 1.4 },
];

function Stars() {
  const stars = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * Math.PI * 2;
    const radius = 10 + (i % 5);
    return [Math.cos(angle) * radius, 3 + ((i * 7) % 5), Math.sin(angle) * radius - 6] as [number, number, number];
  });

  return (
    <>
      {stars.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.05, 6, 6]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={1} />
        </mesh>
      ))}
    </>
  );
}

export function OutdoorNight() {
  return (
    <>
      <color attach="background" args={["#0a1230"]} />
      <hemisphereLight args={["#5568b8", "#0a1230", 0.35]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#151d3a" roughness={0.95} />
      </mesh>
      <mesh position={[4, 6, -10]}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshStandardMaterial color="#f2eecb" emissive="#f2eecb" emissiveIntensity={0.6} />
      </mesh>
      <Stars />
      {TREES.map((tree, i) => (
        <Tree key={i} {...tree} />
      ))}
    </>
  );
}
