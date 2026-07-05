import { Composition } from "remotion";
import { Episode1Composition, getEpisode1Timeline } from "./Episode1Composition";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  const { totalDurationInFrames } = getEpisode1Timeline(FPS);

  return (
    <>
      <Composition
        id="Episode1"
        component={Episode1Composition}
        durationInFrames={totalDurationInFrames}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
