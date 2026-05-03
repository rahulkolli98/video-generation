import {
  AbsoluteFill,
  Audio,
  cancelRender,
  continueRender,
  delayRender,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { useEffect, useState } from "react";
import { DynamicElements } from "./components/DynamicElements";
import { MiamiCaptionTrack } from "./components/MiamiCaptionTrack";
import { MIAMI_SRT_CHUNKS, MIAMI_SRT_DURATION_IN_FRAMES } from "./data/miamiSrt";
import { waitForMiamiFonts } from "./lib/miamiFonts";

const timedChunks = MIAMI_SRT_CHUNKS;
export const MIAMI_DURATION_IN_FRAMES = MIAMI_SRT_DURATION_IN_FRAMES;

export const MyComposition = () => {
  const [fontHandle] = useState(() =>
    delayRender("Loading Miami fonts", { timeoutInMilliseconds: 60000 }),
  );
  const [fontsReady, setFontsReady] = useState(false);
  const frame = useCurrentFrame();

  useEffect(() => {
    let cancelled = false;

    waitForMiamiFonts()
      .then(() => {
        if (cancelled) {
          return;
        }

        setFontsReady(true);
        continueRender(fontHandle);
      })
      .catch((error) => {
        cancelRender(error);
      });

    return () => {
      cancelled = true;
    };
  }, [fontHandle]);

  const progress = interpolate(frame, [0, MIAMI_DURATION_IN_FRAMES], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (!fontsReady) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060C1F",
      }}
    >
      <Img
        src={staticFile("white-background.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.08,
        }}
      />

      <Img
        src={staticFile("background-texture.jpg")}
        style={{
          position: "absolute",
          width: "110%",
          height: "110%",
          left: "-5%",
          top: "-5%",
          objectFit: "cover",
          opacity: 0.24,
          // Zoom pulse: slow parallax zoom from 1.02 → 1.08 + subtle float
          transform: `translateY(${Math.sin(frame / 40) * 8}px) scale(${1.02 + (frame / MIAMI_DURATION_IN_FRAMES) * 0.06})`,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 80% at 50% 100%, rgba(12,22,48,0.2) 0%, rgba(6,12,31,0.9) 65%, rgba(6,12,31,1) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          height: 8,
          width: `${progress}%`,
          background: "linear-gradient(90deg, #1A3DB8 0%, #4080FF 60%, #E8EAF0 100%)",
          boxShadow: "0 0 14px rgba(64, 128, 255, 0.7)",
        }}
      />

      <DynamicElements />
      <MiamiCaptionTrack chunks={timedChunks} />
      <Audio src={staticFile("miami-voiceover.mp3")} />
    </AbsoluteFill>
  );
};
