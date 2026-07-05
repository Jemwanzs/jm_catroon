import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { allBeats, episode1 } from "../src/episodes/season-1/episode-1";
import type { CharacterId } from "../src/episodes/types";

/**
 * Offline fallback voice engine: uses the Windows SAPI voices already installed
 * on this machine (no API key, no account, works today). Swap to
 * `scripts/generate-voice-lines.ts` (ElevenLabs) for production-quality voices
 * once API keys are set up — same output paths, so nothing else needs to change.
 */
interface LocalVoiceProfile {
  sapiVoice: "Microsoft David Desktop" | "Microsoft Zira Desktop";
  rate: string;
  pitch: string;
}

const LOCAL_VOICE_PROFILES: Record<CharacterId, LocalVoiceProfile> = {
  james: { sapiVoice: "Microsoft David Desktop", rate: "-10%", pitch: "-10%" },
  bright: { sapiVoice: "Microsoft David Desktop", rate: "+25%", pitch: "+20%" },
  libbie: { sapiVoice: "Microsoft Zira Desktop", rate: "+5%", pitch: "0%" },
  shanniz: { sapiVoice: "Microsoft Zira Desktop", rate: "+30%", pitch: "+30%" },
};

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSsml(profile: LocalVoiceProfile, text: string): string {
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><voice name="${profile.sapiVoice}"><prosody rate="${profile.rate}" pitch="${profile.pitch}">${escapeXml(text)}</prosody></voice></speak>`;
}

function getWavDurationSeconds(buffer: Buffer): number {
  if (buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WAVE") {
    throw new Error("Not a valid WAV file");
  }
  let offset = 12;
  let sampleRate = 0;
  let blockAlign = 0;
  let dataSize = 0;
  while (offset + 8 <= buffer.length) {
    const chunkId = buffer.toString("ascii", offset, offset + 4);
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const chunkStart = offset + 8;
    if (chunkId === "fmt ") {
      sampleRate = buffer.readUInt32LE(chunkStart + 4);
      blockAlign = buffer.readUInt16LE(chunkStart + 12);
    } else if (chunkId === "data") {
      dataSize = chunkSize;
    }
    offset = chunkStart + chunkSize + (chunkSize % 2);
  }
  if (!sampleRate || !blockAlign) {
    throw new Error("Could not parse WAV fmt chunk");
  }
  return dataSize / (sampleRate * blockAlign);
}

async function main() {
  const outDir = path.join(process.cwd(), "public", "assets", "audio", episode1.id);
  await mkdir(outDir, { recursive: true });

  const manifest = allBeats.map((beat) => ({
    id: beat.id,
    outFile: path.join(outDir, `${beat.id}.wav`),
    ssml: buildSsml(LOCAL_VOICE_PROFILES[beat.speaker], beat.line),
  }));

  const manifestPath = path.join(process.cwd(), "scripts", "tts", ".manifest.json");
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2), "utf-8");

  console.log(`Synthesizing ${manifest.length} lines via Windows SAPI...`);
  const result = spawnSync(
    "powershell.exe",
    [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      path.join(process.cwd(), "scripts", "tts", "generate-wavs.ps1"),
      "-ManifestPath",
      manifestPath,
    ],
    { stdio: "inherit" }
  );

  if (result.status !== 0) {
    throw new Error(`PowerShell TTS generation failed with exit code ${result.status}`);
  }

  const durations: Record<string, number> = {};
  for (const entry of manifest) {
    const buffer = await readFile(entry.outFile);
    durations[entry.id] = Math.round(getWavDurationSeconds(buffer) * 100) / 100;
  }

  const durationsPath = path.join(outDir, "durations.json");
  await writeFile(durationsPath, JSON.stringify(durations, null, 2), "utf-8");
  console.log(`Wrote real audio durations to ${durationsPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
