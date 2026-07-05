interface TreeProps {
  position: [number, number, number];
  scale?: number;
}

export function Tree({ position, scale = 1 }: TreeProps) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.2, 8]} />
        <meshStandardMaterial color="#6b4a30" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.75, 12, 12]} />
        <meshStandardMaterial color="#3f8f4f" roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0.35, 1.9, 0.2]} castShadow>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial color="#4aa85c" roughness={0.85} flatShading />
      </mesh>
      <mesh position={[-0.3, 1.85, -0.15]} castShadow>
        <sphereGeometry args={[0.45, 12, 12]} />
        <meshStandardMaterial color="#3a7d48" roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}
