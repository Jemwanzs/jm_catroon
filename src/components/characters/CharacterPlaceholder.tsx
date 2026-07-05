"use client";

import { Text } from "@react-three/drei";
import type { CharacterDefinition } from "@/characters/types";

interface CharacterPlaceholderProps {
  character: CharacterDefinition;
  position?: [number, number, number];
}

/**
 * Stand-in body for a character until its rigged GLB/GLTF model
 * (see character.modelPath) is dropped into /public/assets/models.
 * Swap this out for a <primitive object={gltf.scene} /> once ready —
 * keep every other call site (scenes, episodes) unchanged.
 */
export function CharacterPlaceholder({ character, position = [0, 0, 0] }: CharacterPlaceholderProps) {
  const { primary, accent } = character.colors;

  return (
    <group position={position}>
      <mesh position={[0, 1, 0]} castShadow>
        <capsuleGeometry args={[0.4, 1, 8, 16]} />
        <meshStandardMaterial color={primary} />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color={accent} />
      </mesh>
      <Text position={[0, 2.5, 0]} fontSize={0.25} color="white" anchorX="center" anchorY="middle">
        {character.name}
      </Text>
    </group>
  );
}
