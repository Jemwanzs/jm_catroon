import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { ALL_CHARACTERS } from "../src/characters";
import type { CharacterDefinition } from "../src/characters/types";
import { allBeats, episode1 } from "../src/episodes/season-1/episode-1";
import type { CharacterId } from "../src/episodes/types";

const MODEL_ID = "eleven_multilingual_v2";

const CHARACTER_BY_ID = Object.fromEntries(
  ALL_CHARACTERS.map((character) => [character.id, character])
) as Record<CharacterId, CharacterDefinition>;

async function main() {
  if (!process.env.ELEVENLABS_API_KEY) {
    throw new Error("Set ELEVENLABS_API_KEY in .env.local before running this script.");
  }

  const client = new ElevenLabsClient();
  const outDir = path.join(process.cwd(), "public", "assets", "audio", episode1.id);
  await mkdir(outDir, { recursive: true });

  for (const beat of allBeats) {
    const character = CHARACTER_BY_ID[beat.speaker];

    if (!character.voice.voiceId) {
      console.warn(`Skipping ${beat.id}: no voice.voiceId set for ${character.name} yet (see src/characters/${character.name}.ts).`);
      continue;
    }

    const outFile = path.join(outDir, `${beat.id}.mp3`);
    console.log(`Generating ${outFile} — ${character.name}: "${beat.line}"`);

    const audio = await client.textToSpeech.convert(character.voice.voiceId, {
      text: beat.line,
      modelId: MODEL_ID,
    });

    const arrayBuffer = await new Response(audio).arrayBuffer();
    await writeFile(outFile, Buffer.from(arrayBuffer));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
