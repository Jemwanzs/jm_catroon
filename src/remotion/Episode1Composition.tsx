import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { RemotionScene } from "./RemotionScene";
import { AnimatedCharacter } from "@/components/characters/AnimatedCharacter";
import { DialogueBox } from "@/components/dialogue/DialogueBox";
import { allBeats, episode1 } from "@/episodes/season-1/episode-1";
import { ALL_CHARACTERS, type CharacterDefinition } from "@/characters";
import type { CharacterId, EpisodeBeat } from "@/episodes/types";
import audioDurations from "../../public/assets/audio/s1e1/durations.json";

const CHARACTER_BY_ID = Object.fromEntries(
  ALL_CHARACTERS.map((character) => [character.id, character])
) as Record<CharacterId, CharacterDefinition>;

const REAL_AUDIO_DURATIONS = audioDurations as Record<string, number>;
const PAUSE_AFTER_LINE_SECONDS = 0.4;

function layoutPositions(cast: CharacterId[]): [number, number, number][] {
  const spacing = 2.2;
  const startX = -((cast.length - 1) * spacing) / 2;
  return cast.map((_, i) => [startX + i * spacing, 0, 0]);
}

/** Real spoken-audio length (plus a beat of silence) when available, otherwise the hand-authored estimate. */
function getBeatDurationInSeconds(beat: EpisodeBeat): number {
  const measured = REAL_AUDIO_DURATIONS[beat.id];
  return measured ? measured + PAUSE_AFTER_LINE_SECONDS : beat.durationInSeconds;
}

function getAudioSrc(beat: EpisodeBeat): string | null {
  if (!REAL_AUDIO_DURATIONS[beat.id]) return null;
  return staticFile(`assets/audio/${episode1.id}/${beat.id}.wav`);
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
    const durationInFrames = Math.round(getBeatDurationInSeconds(beat) * fps);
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
        const audioSrc = getAudioSrc(beat);

        return (
          <Sequence key={beat.id} from={from} durationInFrames={durationInFrames} name={beat.id}>
            <AbsoluteFill>
              {audioSrc && <Audio src={audioSrc} />}
              <RemotionScene environment={beat.environment}>
                {beat.cast.map((id, i) => (
                  <AnimatedCharacter
                    key={id}
                    character={CHARACTER_BY_ID[id]}
                    position={positions[i]}
                    isSpeaking={id === beat.speaker}
                  />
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
