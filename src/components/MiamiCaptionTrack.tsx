import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import type { CSSProperties } from "react";
import type { SrtCaptionChunk } from "../lib/parseSrt";
import {
  BEBAS_NEUE_FONT_FAMILY,
  EB_GARAMOND_FONT_FAMILY,
} from "../lib/miamiFonts";

type CaptionPlacement = SrtCaptionChunk;

type SubtitleTheme = {
  color: string;
  shadow: string;
  tiltDeg: number;
  pulseBoost: number;
  weight: number;
};

const TEAM_THEME_RULES: Array<{ regex: RegExp; color: string }> = [
  { regex: /mercedes|antonelli|kimi/i, color: "#88B9FF" },
  { regex: /mclaren/i, color: "#FFB26E" },
  { regex: /ferrari/i, color: "#FF7D86" },
  { regex: /red bull/i, color: "#8AB2FF" },
];

const KEY_MOMENT_RE = /truth|illusion|serious|stress|subscribe|reset|call|weekend/i;

const getSubtitleTheme = (text: string, isEmphasis: boolean): SubtitleTheme => {
  const clean = text.trim();

  if (isEmphasis) {
    return {
      color: "#E8C46A",
      shadow: "0 0 52px rgba(232,196,106,0.48), 0 8px 28px rgba(0,0,0,0.62)",
      tiltDeg: -4,
      pulseBoost: 1.08,
      weight: 600,
    };
  }

  if (clean.includes("?")) {
    return {
      color: "#9FDBFF",
      shadow: "0 0 34px rgba(112,196,255,0.38), 0 8px 24px rgba(0,0,0,0.56)",
      tiltDeg: -3,
      pulseBoost: 1.04,
      weight: 500,
    };
  }

  if (/\d/.test(clean)) {
    return {
      color: "#FFD892",
      shadow: "0 0 34px rgba(255,216,146,0.34), 0 8px 24px rgba(0,0,0,0.56)",
      tiltDeg: -2,
      pulseBoost: 1.03,
      weight: 500,
    };
  }

  for (const rule of TEAM_THEME_RULES) {
    if (rule.regex.test(clean)) {
      return {
        color: rule.color,
        shadow: `0 0 30px ${rule.color}66, 0 8px 24px rgba(0,0,0,0.56)`,
        tiltDeg: -2,
        pulseBoost: 1.02,
        weight: 500,
      };
    }
  }

  if (KEY_MOMENT_RE.test(clean)) {
    return {
      color: "#E8C46A",
      shadow: "0 0 34px rgba(232,196,106,0.35), 0 8px 24px rgba(0,0,0,0.56)",
      tiltDeg: -2,
      pulseBoost: 1.03,
      weight: 500,
    };
  }

  return {
    color: "#F7F8FA",
    shadow: "0 8px 28px rgba(0,0,0,0.52)",
    tiltDeg: -2,
    pulseBoost: 1,
    weight: 450,
  };
};

export const MiamiCaptionTrack: React.FC<{ chunks: CaptionPlacement[] }> = ({ chunks }) => {
  return (
    <AbsoluteFill>
      {chunks.map((chunk) => (
        <Sequence
          key={chunk.id}
          from={chunk.startFrame}
          durationInFrames={chunk.durationInFrames}
          name={chunk.text}
        >
          <CaptionCard chunk={chunk} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const CaptionCard: React.FC<{ chunk: CaptionPlacement }> = ({ chunk }) => {
  const frame = useCurrentFrame();
  const enter = Math.min(10, Math.floor(chunk.durationInFrames / 3));
  const exitStart = Math.max(0, chunk.durationInFrames - enter);

  const opacity = interpolate(
    frame,
    [0, enter, exitStart, chunk.durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const y = interpolate(frame, [0, enter], [36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isEmphasis = chunk.mode === "emphasis";
  const theme = getSubtitleTheme(chunk.text, isEmphasis);

  const baseScale = isEmphasis
    ? interpolate(frame, [0, enter], [0.88, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [0, enter], [0.96, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Content-reactive micro motion: stronger wobble on questions.
  const wobble = chunk.text.includes("?")
    ? Math.sin(frame / 1.9) * 3.2
    : Math.sin(frame / 2.4) * 1.1;
  const scale = baseScale * theme.pulseBoost;

  const sharedTextStyle: CSSProperties = {
    color: theme.color,
    textAlign: "center",
    textShadow: theme.shadow,
    fontStyle: "italic",
    fontWeight: theme.weight,
    transform: `skewX(${theme.tiltDeg}deg) translateY(${wobble}px)`,
  };

  // Both modes: vertically centered in frame (subtitle zone ~700-1200px of 1920)
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        // Shift center point down slightly to sit in the lower-center zone
        paddingTop: isEmphasis ? 560 : 480,
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
      }}
    >
      {isEmphasis ? (
        // Emphasis: centered, italic serif with stronger stylization.
        <div
          style={{
            ...sharedTextStyle,
            fontFamily: `${EB_GARAMOND_FONT_FAMILY}, Garamond, Georgia, serif`,
            fontSize: 128,
            lineHeight: 1.0,
            letterSpacing: 2,
            maxWidth: 860,
            padding: "0 48px",
          }}
        >
          {chunk.text}
        </div>
      ) : (
        // Normal: italicized and color-reactive based on content.
        <div
          style={{
            ...sharedTextStyle,
            fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, "Arial Black", sans-serif`,
            fontSize: 86,
            lineHeight: 1.08,
            letterSpacing: 1.8,
            textTransform: "uppercase",
            maxWidth: 920,
            padding: "0 42px",
          }}
        >
          {chunk.text}
        </div>
      )}
    </AbsoluteFill>
  );
};
