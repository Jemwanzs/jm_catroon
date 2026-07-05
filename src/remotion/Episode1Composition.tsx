import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { RemotionScene } from "./RemotionScene";
import { CharacterPlaceholder } from "@/components/characters/CharacterPlaceholder";
import { DialogueBox } from "@/components/dialogue/DialogueBox";
import { allBeats } from "@/episodes/season-1/episode-1";
import { ALL_CHARACTERS, type CharacterDefinition } from "@/characters";
import type { CharacterId, EpisodeBeat } from "@/episodes/types";

const CHARACTER_BY_ID = Object.fromEntries(
  ALL_CHARACTERS.map((character) => [character.id, character])
) as Record<CharacterId, CharacterDefinition>;

function layoutPositions(cast: CharacterId[]): [number, number, number][] {
  const spacing = 2.2;
  const startX = -((cast.length - 1) * spacing) / 2;
  return cast.map((_, i) => [startX + i * spacing, 0, 0]);
}

interface TimelineEntry {
  beat: EpisodeBeat;
  from: number;
  durationInFrames: number;
}

/** Lays beats out back-to-back on the frame timeline; each beat's duration is rounded once, so sums stay exact. */
export function getEpisode1Timeline(fps: number): { entries: TimelineEntry[]; totalDurationInFrames: number } {
  let cursor = 0;
  const entries = allBeats.map((beat) => {
    const durationInFrames = Math.round(beat.durationInSeconds * fps);
    const from = cursor;
    cursor += durationInFrames;
    return { beat, from, durationInFrames };
  });
  return { entries, totalDurationInFrames: cursor };
}

export function Episode1Composition() {
  const { fps } = useVideoConfig();
  const { entries } = getEpisode1Timeline(fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {entries.map(({ beat, from, durationInFrames }) => {
        const positions = layoutPositions(beat.cast);

        return (
          <Sequence key={beat.id} from={from} durationInFrames={durationInFrames} name={beat.id}>
            <AbsoluteFill>
              <RemotionScene background={beat.background}>
                {beat.cast.map((id, i) => (
                  <CharacterPlaceholder key={id} character={CHARACTER_BY_ID[id]} position={positions[i]} />
                ))}
              </RemotionScene>
              <DialogueBox speaker={CHARACTER_BY_ID[beat.speaker]} line={beat.line} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
