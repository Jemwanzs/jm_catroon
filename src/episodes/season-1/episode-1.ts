import type { EpisodeDefinition } from "../types";

export const episode1: EpisodeDefinition = {
  id: "s1e1",
  season: 1,
  episode: 1,
  title: "The Great Dream Challenge",
  segments: [
    {
      id: "opening",
      title: "Opening Scene",
      beats: [
        {
          id: "s1e1-open-1",
          durationInSeconds: 5,
          speaker: "bright",
          cast: ["bright", "libbie"],
          environment: "home-room",
          line: "Captain Libbie, your airplane cannot beat my gaming spaceship!",
        },
        {
          id: "s1e1-open-2",
          durationInSeconds: 5,
          speaker: "libbie",
          cast: ["bright", "libbie"],
          environment: "home-room",
          line: "A real pilot can fly higher than your game levels!",
        },
      ],
    },
    {
      id: "mainStory",
      title: "James Enters / The Great Dream Challenge",
      beats: [
        {
          id: "s1e1-main-1",
          durationInSeconds: 8,
          speaker: "james",
          cast: ["james", "bright", "libbie"],
          environment: "home-room",
          line: "Welcome to the Great Dream Challenge! Bright explains how gaming changes the world, Libbie explains how pilots connect people. Winner takes the Future Star Trophy.",
        },
        {
          id: "s1e1-main-2",
          durationInSeconds: 8,
          speaker: "bright",
          cast: ["bright"],
          environment: "outdoor-day",
          line: "Games aren't just playing — they teach strategy, creativity, technology, and problem solving!",
        },
        {
          id: "s1e1-main-3",
          durationInSeconds: 5,
          speaker: "shanniz",
          cast: ["bright", "shanniz"],
          environment: "outdoor-day",
          line: "Wait, I joined your game by accident... and I'm winning?!",
        },
        {
          id: "s1e1-main-4",
          durationInSeconds: 8,
          speaker: "libbie",
          cast: ["libbie"],
          environment: "outdoor-day",
          line: "Pilots connect countries and help people travel. It takes discipline and confidence!",
        },
        {
          id: "s1e1-main-5",
          durationInSeconds: 5,
          speaker: "shanniz",
          cast: ["libbie", "shanniz"],
          environment: "outdoor-day",
          line: "I packed snacks for the flight! My teddy bear even has its own passport.",
        },
      ],
    },
    {
      id: "lessonEnding",
      title: "Ending Lesson",
      beats: [
        {
          id: "s1e1-lesson-1",
          durationInSeconds: 6,
          speaker: "james",
          cast: ["james", "bright", "libbie", "shanniz"],
          environment: "home-room",
          line: "The biggest dream isn't about beating someone else — it's about becoming the best version of yourself.",
        },
        {
          id: "s1e1-lesson-2",
          durationInSeconds: 5,
          speaker: "bright",
          cast: ["bright", "libbie"],
          environment: "home-room",
          line: "Let's combine dreams — a flying adventure game!",
        },
      ],
    },
    {
      id: "teaser",
      title: "Cliffhanger",
      beats: [
        {
          id: "s1e1-teaser-1",
          durationInSeconds: 5,
          speaker: "bright",
          cast: ["bright", "libbie"],
          environment: "outdoor-night",
          line: "Your next mission is waiting... TO BE CONTINUED...",
        },
      ],
    },
  ],
};

export const allBeats = episode1.segments.flatMap((segment) => segment.beats);
