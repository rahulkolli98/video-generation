import "./index.css";
import { Composition } from "remotion";
import { MIAMI_DURATION_IN_FRAMES, MyComposition } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MiamiShort"
        component={MyComposition}
        durationInFrames={MIAMI_DURATION_IN_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
