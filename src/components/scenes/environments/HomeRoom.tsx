export function HomeRoom() {
  return (
    <>
      <color attach="background" args={["#f2e4c9"]} />
      <hemisphereLight args={["#fff6e0", "#c9b28a", 0.5]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#c9a06a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 5, -6]}>
        <planeGeometry args={[40, 12]} />
        <meshStandardMaterial color="#f6e9c9" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1]} receiveShadow>
        <circleGeometry args={[2.6, 32]} />
        <meshStandardMaterial color="#d97b5b" roughness={0.9} />
      </mesh>
    </>
  );
}
