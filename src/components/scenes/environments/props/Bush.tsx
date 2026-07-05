interface BushProps {
  position: [number, number, number];
  scale?: number;
}

export function Bush({ position, scale = 1 }: BushProps) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 12, 12]} />
        <meshStandardMaterial color="#4d9a54" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0.25, 0.2, 0.1]} castShadow receiveShadow>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color="#59ab5f" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[-0.2, 0.18, -0.1]} castShadow receiveShadow>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial color="#438c49" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}
