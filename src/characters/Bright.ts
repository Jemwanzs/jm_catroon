import type { CharacterDefinition } from "./types";

export const Bright: CharacterDefinition = {
  id: "bright",
  name: "Bright",
  role: "The Gamer",
  personality: ["Creative", "Energetic", "Funny", "Competitive"],
  colors: { primary: "#0057ff", secondary: "#0a0a0a", accent: "#39ff14" },
  voice: { description: "Excited young energetic voice" },
  modelPath: "/assets/models/bright.glb",
};
