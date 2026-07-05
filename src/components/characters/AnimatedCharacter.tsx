import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CharacterDefinition } from "@/characters/types";

interface AnimatedCharacterProps {
  character: CharacterDefinition;
  position?: [number, number, number];
  /** True while this character is the one delivering the current line — drives the mouth-flap talk cycle. */
  isSpeaking?: boolean;
}

const WALK_SPEED = 3.4;
const LEG_SWING = 0.5;
const ARM_SWING = 0.45;
const HIP_BOB = 0.06;
const TORSO_SWAY = 0.05;
const PACE_DRIFT = 0.35;
const PACE_SPEED = 0.6;
const SKIN_TONE = "#e8b48a";

/**
 * Procedural humanoid rig (torso/head/arms/legs built from primitives) with a
 * deterministic walk-and-talk cycle driven by Remotion's frame clock — so the
 * exact same motion plays back in the Player preview and in the rendered MP4.
 * Swap the meshes below for `<primitive object={gltf.scene} />` once a real
 * rigged GLB (see character.modelPath) replaces this stand-in body.
 */
export function AnimatedCharacter({ character, position = [0, 0, 0], isSpeaking = false }: AnimatedCharacterProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const { primary, secondary, accent } = character.colors;

  const phase = t * WALK_SPEED;
  const legSwingL = Math.sin(phase) * LEG_SWING;
  const legSwingR = Math.sin(phase + Math.PI) * LEG_SWING;
  const armSwingL = Math.sin(phase + Math.PI) * ARM_SWING;
  const armSwingR = Math.sin(phase) * ARM_SWING;
  const hipBob = Math.abs(Math.sin(phase)) * HIP_BOB;
  const torsoSway = Math.sin(phase) * TORSO_SWAY;
  const paceX = Math.sin(t * PACE_SPEED) * PACE_DRIFT;
  const mouthOpen = isSpeaking ? Math.abs(Math.sin(t * 14)) * 0.35 : 0;

  return (
    <group position={[position[0] + paceX, position[1], position[2]]}>
      <group position={[0, 1 + hipBob, 0]} rotation={[0, 0, torsoSway]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <capsuleGeometry args={[0.35, 0.6, 8, 16]} />
          <meshStandardMaterial color={primary} />
        </mesh>

        <group position={[0, 1.25, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.28, 24, 24]} />
            <meshStandardMaterial color={SKIN_TONE} />
          </mesh>
          <mesh position={[0, 0.14, -0.02]} castShadow>
            <sphereGeometry args={[0.29, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={accent} />
          </mesh>
          <mesh position={[-0.1, 0.02, 0.25]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="black" />
          </mesh>
          <mesh position={[0.1, 0.02, 0.25]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="black" />
          </mesh>
          <mesh position={[0, -0.12, 0.26]} scale={[1, 1 + mouthOpen, 1]}>
            <boxGeometry args={[0.12, 0.03, 0.02]} />
            <meshStandardMaterial color="#7a2e2e" />
          </mesh>
        </group>

        <group position={[-0.42, 0.75, 0]} rotation={[armSwingL, 0, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.5, 6, 12]} />
            <meshStandardMaterial color={secondary} />
          </mesh>
        </group>
        <group position={[0.42, 0.75, 0]} rotation={[armSwingR, 0, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.5, 6, 12]} />
            <meshStandardMaterial color={secondary} />
          </mesh>
        </group>

        <group position={[-0.16, 0.05, 0]} rotation={[legSwingL, 0, 0]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.55, 6, 12]} />
            <meshStandardMaterial color="#2b2b2b" />
          </mesh>
        </group>
        <group position={[0.16, 0.05, 0]} rotation={[legSwingR, 0, 0]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.55, 6, 12]} />
            <meshStandardMaterial color="#2b2b2b" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
