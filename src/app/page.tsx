"use client";

import { Player } from "@remotion/player";
import { Episode1Composition, getEpisode1Timeline } from "@/remotion/Episode1Composition";
import { ALL_CHARACTERS } from "@/characters";
import { episode1 } from "@/episodes/season-1/episode-1";

const FPS = 30;

export default function Home() {
  const { totalDurationInFrames } = getEpisode1Timeline(FPS);

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10 font-sans dark:bg-black sm:px-12">
      <main className="mx-auto flex max-w-5xl flex-col gap-12">
        <header>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            The Bright Future Squad — Preview Studio
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Season {episode1.season}, Episode {episode1.episode}: &ldquo;{episode1.title}&rdquo;
          </p>
        </header>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-950 dark:text-zinc-50">Scene Preview</h2>
          <div className="overflow-hidden rounded-xl border border-zinc-200 shadow-sm dark:border-zinc-800">
            <Player
              component={Episode1Composition}
              durationInFrames={totalDurationInFrames}
              fps={FPS}
              compositionWidth={1920}
              compositionHeight={1080}
              style={{ width: "100%" }}
              controls
              loop
            />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-950 dark:text-zinc-50">Character Library</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ALL_CHARACTERS.map((character) => (
              <div
                key={character.id}
                className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
                style={{ borderTopColor: character.colors.primary, borderTopWidth: 4 }}
              >
                <div
                  className="mb-3 h-16 w-16 rounded-full"
                  style={{ backgroundColor: character.colors.primary }}
                />
                <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">{character.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{character.role}</p>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500">{character.personality.join(", ")}</p>
                <p className="mt-2 text-xs italic text-zinc-500 dark:text-zinc-500">{character.voice.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-950 dark:text-zinc-50">Episodes</h2>
          <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="font-medium text-zinc-950 dark:text-zinc-50">
              S{episode1.season}E{episode1.episode} — {episode1.title}
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {episode1.segments.length} segments · {episode1.segments.flatMap((s) => s.beats).length} beats
            </p>
          </div>
        </section>

        <footer className="text-sm text-zinc-500 dark:text-zinc-500">
          Run <code>npm run remotion</code> to open Remotion Studio, or <code>npm run render</code> to export the
          episode to <code>out/episode-1.mp4</code>.
        </footer>
      </main>
    </div>
  );
}
