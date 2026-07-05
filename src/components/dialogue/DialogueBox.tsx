import type { CharacterDefinition } from "@/characters/types";

interface DialogueBoxProps {
  speaker: CharacterDefinition;
  line: string;
}

/**
 * Plain inline-styled caption bar (no Tailwind classes) so it renders
 * identically in the Next.js preview and in Remotion's separate bundler.
 */
export function DialogueBox({ speaker, line }: DialogueBoxProps) {
  return (
    <div
      style={{
        position: "absolute",
        left: "8%",
        right: "8%",
        bottom: "8%",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <span
        style={{
          alignSelf: "flex-start",
          background: speaker.colors.primary,
          color: speaker.colors.secondary,
          padding: "4px 14px",
          borderRadius: 8,
          fontWeight: 700,
          fontSize: 22,
        }}
      >
        {speaker.name}
      </span>
      <span
        style={{
          background: "rgba(0,0,0,0.75)",
          color: "white",
          padding: "12px 18px",
          borderRadius: 10,
          fontSize: 28,
          lineHeight: 1.3,
        }}
      >
        {line}
      </span>
    </div>
  );
}
