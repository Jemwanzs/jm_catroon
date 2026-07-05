import type { ComponentType } from "react";
import type { EnvironmentTheme } from "./types";
import { HomeRoom } from "./HomeRoom";
import { OutdoorDay } from "./OutdoorDay";
import { OutdoorNight } from "./OutdoorNight";

export type { EnvironmentTheme };

export const ENVIRONMENTS: Record<EnvironmentTheme, ComponentType> = {
  "home-room": HomeRoom,
  "outdoor-day": OutdoorDay,
  "outdoor-night": OutdoorNight,
};
