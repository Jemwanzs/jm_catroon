import type { CharacterDefinition } from "./types";

export const James: CharacterDefinition = {
  id: "james",
  name: "James",
  role: "The Sponsor / Mentor / Vision Builder",
  personality: ["Smart", "Calm", "Funny", "Encouraging", "Problem solver"],
  colors: { primary: "#5b3a29", secondary: "#f5f0e6", accent: "#1a1a1a" },
  voice: { description: "Warm mature voice" },
  modelPath: "/assets/models/james.glb",
};
