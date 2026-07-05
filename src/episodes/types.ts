import type { EnvironmentTheme } from "@/components/scenes/environments/types";

export type CharacterId = "james" | "bright" | "libbie" | "shanniz";

export interface EpisodeBeat {
  id: string;
  /** Seconds this beat plays for. */
  durationInSeconds: number;
  speaker: CharacterId;
  line: string;
  /** Characters visible on stage during this beat, left to right. */
  cast: CharacterId[];
  environment: EnvironmentTheme;
}

export interface EpisodeSegment {
  id: "opening" | "mainStory" | "lessonEnding" | "teaser";
  title: string;
  beats: EpisodeBeat[];
}

export interface EpisodeDefinition {
  id: string;
  season: number;
  episode: number;
  title: string;
  segments: EpisodeSegment[];
}
