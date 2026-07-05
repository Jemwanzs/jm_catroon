export interface CharacterColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface CharacterVoice {
  description: string;
  /** ElevenLabs (or other TTS provider) voice id, once assigned. */
  voiceId?: string;
}

export interface CharacterDefinition {
  id: string;
  name: string;
  role: string;
  personality: string[];
  colors: CharacterColors;
  voice: CharacterVoice;
  /** Path under /public to the character's GLB/GLTF model, once created. */
  modelPath: string;
}
