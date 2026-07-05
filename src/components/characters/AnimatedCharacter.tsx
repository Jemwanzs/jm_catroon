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
const TROUSER_COLOR = "#33363d";
const SHOE_COLOR = "#161616";
const BLUSH_COLOR = "#e8836f";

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
  const blink = Math.pow(Math.max(0, Math.sin(t * 0.7)), 40);

  return (
    <group position={[position[0] + paceX, position[1], position[2]]}>
      <group position={[0, 1 + hipBob, 0]} rotation={[0, 0, torsoSway]}>
        {/* Torso */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <capsuleGeometry args={[0.35, 0.6, 8, 20]} />
          <meshStandardMaterial color={primary} roughness={0.75} />
        </mesh>

        {/* Head */}
        <group position={[0, 1.25, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.28, 32, 32]} />
            <meshStandardMaterial color={SKIN_TONE} roughness={0.55} />
          </mesh>
          {/* Hair / accent cap */}
          <mesh position={[0, 0.14, -0.02]} castShadow>
            <sphereGeometry args={[0.29, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={accent} roughness={0.4} />
          </mesh>
          {/* Eyebrows */}
          <mesh position={[-0.1, 0.11, 0.24]} rotation={[0, 0, 0.15]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshStandardMaterial color="#3a2a1e" />
          </mesh>
          <mesh position={[0.1, 0.11, 0.24]} rotation={[0, 0, -0.15]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshStandardMaterial color="#3a2a1e" />
          </mesh>
          {/* Eyes (squash vertically to blink) */}
          <mesh position={[-0.1, 0.02, 0.25]} scale={[1, 1 - blink, 1]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color="black" roughness={0.2} />
          </mesh>
          <mesh position={[0.1, 0.02, 0.25]} scale={[1, 1 - blink, 1]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color="black" roughness={0.2} />
          </mesh>
          {/* Blush */}
          <mesh position={[-0.19, -0.05, 0.18]} rotation={[0, -0.6, 0]}>
            <circleGeometry args={[0.06, 16]} />
            <meshStandardMaterial color={BLUSH_COLOR} roughness={0.9} transparent opacity={0.55} />
          </mesh>
          <mesh position={[0.19, -0.05, 0.18]} rotation={[0, 0.6, 0]}>
            <circleGeometry args={[0.06, 16]} />
            <meshStandardMaterial color={BLUSH_COLOR} roughness={0.9} transparent opacity={0.55} />
          </mesh>
          {/* Mouth (opens while speaking) */}
          <mesh position={[0, -0.12, 0.26]} scale={[1, 1 + mouthOpen, 1]}>
            <boxGeometry args={[0.12, 0.03, 0.02]} />
            <meshStandardMaterial color="#7a2e2e" roughness={0.6} />
          </mesh>
        </group>

        {/* Left arm + hand */}
        <group position={[-0.42, 0.75, 0]} rotation={[armSwingL, 0, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.5, 8, 16]} />
            <meshStandardMaterial color={secondary} roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.62, 0]} castShadow>
            <sphereGeometry args={[0.08, 14, 14]} />
            <meshStandardMaterial color={SKIN_TONE} roughness={0.55} />
          </mesh>
        </group>

        {/* Right arm + hand */}
        <group position={[0.42, 0.75, 0]} rotation={[armSwingR, 0, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.5, 8, 16]} />
            <meshStandardMaterial color={secondary} roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.62, 0]} castShadow>
            <sphereGeometry args={[0.08, 14, 14]} />
            <meshStandardMaterial color={SKIN_TONE} roughness={0.55} />
          </mesh>
        </group>

        {/* Left leg + shoe */}
        <group position={[-0.16, 0.05, 0]} rotation={[legSwingL, 0, 0]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.55, 8, 16]} />
            <meshStandardMaterial color={TROUSER_COLOR} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.68, 0.05]} castShadow>
            <boxGeometry args={[0.14, 0.1, 0.22]} />
            <meshStandardMaterial color={SHOE_COLOR} roughness={0.5} />
          </mesh>
        </group>

        {/* Right leg + shoe */}
        <group position={[0.16, 0.05, 0]} rotation={[legSwingR, 0, 0]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.55, 8, 16]} />
            <meshStandardMaterial color={TROUSER_COLOR} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.68, 0.05]} castShadow>
            <boxGeometry args={[0.14, 0.1, 0.22]} />
            <meshStandardMaterial color={SHOE_COLOR} roughness={0.5} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
