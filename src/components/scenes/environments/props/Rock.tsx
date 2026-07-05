interface RockProps {
  position: [number, number, number];
  scale?: number;
  rotationY?: number;
}

export function Rock({ position, scale = 1, rotationY = 0 }: RockProps) {
  return (
    <mesh position={position} rotation={[0.3, rotationY, 0.15]} scale={scale} castShadow receiveShadow>
      <dodecahedronGeometry args={[0.4, 0]} />
      <meshStandardMaterial color="#8a8578" roughness={0.95} flatShading />
    </mesh>
  );
}
