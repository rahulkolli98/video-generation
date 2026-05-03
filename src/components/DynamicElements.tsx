import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BEBAS_NEUE_FONT_FAMILY } from "../lib/miamiFonts";

// ─── Keyframe constants (30 fps, derived from SRT) ───────────────────────────

/** "…sits 45 points clear in the Constructors" → SRT entries 5-6 */
const STAT_CARD_START = 285;
const STAT_CARD_DURATION = 160; // ~5.3 s

const TRUTH_CHECK_START = 64;
const TRUTH_CHECK_DURATION = 70;

const ILLUSION_START = 467;
const ILLUSION_DURATION = 74;

const UPGRADE_BOARD_START = 885;
const UPGRADE_BOARD_DURATION = 310;

const VERDICT_PANEL_START = 1891;
const VERDICT_PANEL_DURATION = 122;

/** "Here is where it gets serious" → SRT entry 13 */
const FLASH_1_FRAME = 820;

/** Subscribe CTA section → SRT entries 23-25 */
const CTA_START = 1487;
const CTA_DURATION = 240; // covers entries 23-25

/** Echo callback "Miami is not race four" → SRT entry 26 */
const FLASH_2_FRAME = 1737;

const FLASH_DURATION = 18;
const DIVIDER_FRAME = 800; // just before flash 1
const DIVIDER_DURATION = 40;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const GRAPHIC_SCALE = 1.8;

const HudCard: React.FC<{
  children: React.ReactNode;
  width: number;
  top: number;
  left?: number;
  right?: number;
  center?: boolean;
  opacity: number;
  transform: string;
}> = ({ children, width, top, left, right, center, opacity, transform }) => {
  const origin = center ? "top center" : right !== undefined ? "top right" : "top left";

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top,
          left: center ? "50%" : left,
          right: center ? undefined : right,
          width,
          opacity,
          transform: center
            ? `translateX(-50%) scale(${GRAPHIC_SCALE}) ${transform}`
            : `scale(${GRAPHIC_SCALE}) ${transform}`,
          transformOrigin: origin,
          background: "linear-gradient(180deg, rgba(9,17,38,0.94) 0%, rgba(6,12,31,0.88) 100%)",
          border: "1.5px solid rgba(64,128,255,0.5)",
          borderRadius: 20,
          padding: "20px 24px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 18px 48px rgba(0,0,0,0.5), 0 0 22px rgba(64,128,255,0.18)",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

const TruthCheckScanner: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - TRUTH_CHECK_START;

  const opacity = interpolate(local, [0, 8, TRUTH_CHECK_DURATION - 10, TRUTH_CHECK_DURATION], [0, 1, 1, 0], CLAMP);
  const y = interpolate(local, [0, 10], [20, 0], CLAMP);
  const scan = interpolate(local, [4, TRUTH_CHECK_DURATION - 8], [0, 1], CLAMP);
  const confidence = Math.round(interpolate(local, [10, 34], [52, 100], CLAMP));

  if (local < 0 || local > TRUTH_CHECK_DURATION) return null;

  return (
    <HudCard
      width={420}
      top={160}
      center
      opacity={opacity}
      transform={`translateY(${y}px)`}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 22, letterSpacing: 4, color: "#6CA8FF", textTransform: "uppercase" }}>
          Truth Check
        </span>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 16, letterSpacing: 2.5, color: "#E6EEFf", textTransform: "uppercase" }}>
          Scan Live
        </span>
      </div>
      <div style={{ position: "relative", height: 62, borderRadius: 14, overflow: "hidden", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", marginBottom: 12 }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, width: 84, left: `${scan * 100}%`, transform: "translateX(-100%)", background: "linear-gradient(90deg, rgba(64,128,255,0) 0%, rgba(64,128,255,0.34) 55%, rgba(255,255,255,0.16) 100%)" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 18, letterSpacing: 2.5, color: "rgba(210,221,243,0.72)", textTransform: "uppercase" }}>
          Miami signal
        </span>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 28, letterSpacing: 2, color: "#FFFFFF", textTransform: "uppercase" }}>
          {confidence}% locked
        </span>
      </div>
    </HudCard>
  );
};

const IllusionMeter: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - ILLUSION_START;

  const opacity = interpolate(local, [0, 8, ILLUSION_DURATION - 12, ILLUSION_DURATION], [0, 1, 1, 0], CLAMP);
  const x = interpolate(local, [0, 12], [30, 0], CLAMP);
  const split = interpolate(local, [10, 36], [0.72, 0.24], CLAMP);

  if (local < 0 || local > ILLUSION_DURATION) return null;

  return (
    <HudCard
      width={370}
      top={240}
      right={72}
      opacity={opacity}
      transform={`translateX(${x}px)`}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 21, letterSpacing: 3.5, color: "#FF6A74", textTransform: "uppercase" }}>
          Illusion Risk
        </span>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 15, letterSpacing: 2.5, color: "rgba(224,230,246,0.74)", textTransform: "uppercase" }}>
          recalibrating
        </span>
      </div>
      <div style={{ height: 10, borderRadius: 999, overflow: "hidden", background: "rgba(255,255,255,0.06)", marginBottom: 12 }}>
        <div style={{ display: "flex", width: "100%", height: "100%" }}>
          <div style={{ width: `${split * 100}%`, background: "linear-gradient(90deg, #FF5A6A 0%, #FF9099 100%)" }} />
          <div style={{ width: `${(1 - split) * 100}%`, background: "linear-gradient(90deg, #4D8BFF 0%, #D6E7FF 100%)" }} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <div>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 16, letterSpacing: 2.5, color: "rgba(255,255,255,0.58)", textTransform: "uppercase" }}>Old Story</div>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 34, letterSpacing: 1.2, color: "#FF7D88", textTransform: "uppercase" }}>{Math.round(split * 100)}%</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 16, letterSpacing: 2.5, color: "rgba(255,255,255,0.58)", textTransform: "uppercase" }}>Reality</div>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 34, letterSpacing: 1.2, color: "#9BC2FF", textTransform: "uppercase" }}>{Math.round((1 - split) * 100)}%</div>
        </div>
      </div>
    </HudCard>
  );
};

const UpgradeBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - UPGRADE_BOARD_START;

  const opacity = interpolate(local, [0, 10, UPGRADE_BOARD_DURATION - 16, UPGRADE_BOARD_DURATION], [0, 1, 1, 0], CLAMP);
  const y = interpolate(local, [0, 12], [26, 0], CLAMP);
  const mclaren = interpolate(local, [12, 56], [0.18, 0.94], CLAMP);
  const ferrari = interpolate(local, [16, 60], [0.12, 0.72], CLAMP);
  const redBull = interpolate(local, [20, 64], [0.1, 0.66], CLAMP);

  if (local < 0 || local > UPGRADE_BOARD_DURATION) return null;

  return (
    <HudCard width={490} top={198} center opacity={opacity} transform={`translateY(${y}px)`}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 22, letterSpacing: 4, color: "#78AEFF", textTransform: "uppercase" }}>Upgrade Watch</span>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 16, letterSpacing: 2.5, color: "rgba(224,230,246,0.74)", textTransform: "uppercase" }}>Miami to Canada</span>
      </div>
      {[
        { label: "McLaren", value: mclaren, color: "#FFAA57", note: "Nearly new aero" },
        { label: "Ferrari", value: ferrari, color: "#FF5E73", note: "Fresh wing concept" },
        { label: "Red Bull", value: redBull, color: "#6BA6FF", note: "Fresh wing concept" },
      ].map((item) => (
        <div key={item.label} style={{ display: "grid", gridTemplateColumns: "120px 1fr 88px", gap: 12, alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 20, letterSpacing: 3, color: "#FFFFFF", textTransform: "uppercase" }}>{item.label}</div>
            <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 14, letterSpacing: 2, color: "rgba(210,221,243,0.65)", textTransform: "uppercase" }}>{item.note}</div>
          </div>
          <div style={{ height: 10, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div style={{ width: `${item.value * 100}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${item.color} 0%, rgba(255,255,255,0.92) 100%)`, boxShadow: `0 0 14px ${item.color}` }} />
          </div>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 24, letterSpacing: 1.5, color: item.color, textTransform: "uppercase", textAlign: "right" }}>{Math.round(item.value * 100)}%</div>
        </div>
      ))}
    </HudCard>
  );
};

const VerdictPanel: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - VERDICT_PANEL_START;

  const opacity = interpolate(local, [0, 8, VERDICT_PANEL_DURATION - 8, VERDICT_PANEL_DURATION], [0, 1, 1, 0], CLAMP);
  const y = interpolate(local, [0, 10], [18, 0], CLAMP);
  const hold = interpolate(local, [10, 36], [0.2, 0.48], CLAMP);
  const mclaren = interpolate(local, [12, 38], [0.18, 0.31], CLAMP);
  const ferrari = interpolate(local, [14, 40], [0.16, 0.21], CLAMP);

  if (local < 0 || local > VERDICT_PANEL_DURATION) return null;

  return (
    <HudCard width={470} top={236} center opacity={opacity} transform={`translateY(${y}px)`}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 21, letterSpacing: 4, color: "#DDE8FF", textTransform: "uppercase" }}>Weekend Call</span>
        <span style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 16, letterSpacing: 2.5, color: "rgba(224,230,246,0.7)", textTransform: "uppercase" }}>Scenario split</span>
      </div>
      {[
        { label: "Mercedes hold", value: hold, color: "#6BA6FF" },
        { label: "McLaren flip", value: mclaren, color: "#FFAA57" },
        { label: "Ferrari flip", value: ferrari, color: "#FF5E73" },
      ].map((item) => (
        <div key={item.label} style={{ display: "grid", gridTemplateColumns: "160px 1fr 62px", gap: 12, alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 18, letterSpacing: 2.5, color: "#FFFFFF", textTransform: "uppercase" }}>{item.label}</div>
          <div style={{ height: 9, borderRadius: 999, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div style={{ width: `${item.value * 100}%`, height: "100%", borderRadius: 999, background: `linear-gradient(90deg, ${item.color} 0%, rgba(255,255,255,0.92) 100%)` }} />
          </div>
          <div style={{ fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`, fontSize: 22, letterSpacing: 1.5, color: item.color, textTransform: "uppercase", textAlign: "right" }}>{Math.round(item.value * 100)}%</div>
        </div>
      ))}
    </HudCard>
  );
};

// ─── Flash Cut ───────────────────────────────────────────────────────────────
// A quick red-white flash that hits on a beat moment.

const FlashCut: React.FC<{ fromFrame: number }> = ({ fromFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - fromFrame;

  const opacity = interpolate(
    local,
    [0, 3, FLASH_DURATION * 0.4, FLASH_DURATION],
    [0, 0.72, 0.18, 0],
    CLAMP,
  );

  if (local < 0 || local > FLASH_DURATION) return null;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.9) 0%, rgba(255,30,0,0.7) 45%, rgba(255,30,0,0) 75%)",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

// ─── Section Divider ─────────────────────────────────────────────────────────
// A horizontal light sweep that wipes across right-to-left, signaling a gear shift.

const SectionDivider: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - DIVIDER_FRAME;

  const progress = interpolate(local, [0, DIVIDER_DURATION * 0.6], [0, 1], CLAMP);
  const opacity = interpolate(
    local,
    [0, 6, DIVIDER_DURATION * 0.7, DIVIDER_DURATION],
    [0, 1, 1, 0],
    CLAMP,
  );

  if (local < 0 || local > DIVIDER_DURATION) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Sweeping line — placed in the top zone (~30% from top) */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: 0,
          width: `${progress * 100}%`,
          height: 3,
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.9) 60%, rgba(64,128,255,1) 100%)",
          boxShadow: "0 0 18px 3px rgba(64,128,255,0.6)",
          opacity,
        }}
      />
      {/* Label */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, "Arial Black", sans-serif`,
          fontSize: 42,
          letterSpacing: 10,
          color: "rgba(255,255,255,0.55)",
          textTransform: "uppercase",
          opacity: interpolate(local, [DIVIDER_DURATION * 0.5, DIVIDER_DURATION * 0.75, DIVIDER_DURATION], [0, 0.7, 0], CLAMP),
        }}
      >
        The Stress Test
      </div>
    </AbsoluteFill>
  );
};

// ─── Stat Card ───────────────────────────────────────────────────────────────
// Pill badge that slides in from the right: "CONSTRUCTORS LEAD  +45 PTS"

const StatCard: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - STAT_CARD_START;

  const slideIn = 14;
  const slideOut = STAT_CARD_DURATION - 18;

  const y = interpolate(local, [0, slideIn], [48, 0], CLAMP);
  const yOut = interpolate(local, [slideOut, STAT_CARD_DURATION], [0, -36], CLAMP);
  const scaleIn = interpolate(local, [0, slideIn], [0.9, 1], CLAMP);
  const scaleOut = interpolate(local, [slideOut, STAT_CARD_DURATION], [1, 0.96], CLAMP);
  const opacity = interpolate(
    local,
    [0, slideIn, slideOut, STAT_CARD_DURATION],
    [0, 1, 1, 0],
    CLAMP,
  );
  const counter = Math.round(interpolate(local, [8, 52], [0, 45], CLAMP));
  const cardGlow = interpolate(local, [0, 30, 70], [0.2, 0.5, 0.28], CLAMP);
  const mercedesBar = interpolate(local, [6, 50], [0.14, 1], CLAMP);
  const mclarenBar = interpolate(local, [6, 50], [0.1, 0.64], CLAMP);
  const ferrariBar = interpolate(local, [6, 50], [0.08, 0.55], CLAMP);

  if (local < 0 || local > STAT_CARD_DURATION) return null;

  const translateY = local > slideOut ? yOut : y;
  const scale = local > slideOut ? scaleOut : scaleIn;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 360,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px) scale(${scale * GRAPHIC_SCALE})`,
          transformOrigin: "top center",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          width: 470,
          background: "linear-gradient(180deg, rgba(9,17,38,0.94) 0%, rgba(6,12,31,0.88) 100%)",
          border: "1.5px solid rgba(64,128,255,0.68)",
          borderRadius: 20,
          padding: "22px 28px 24px 28px",
          backdropFilter: "blur(12px)",
          boxShadow: `0 18px 48px rgba(0,0,0,0.5), 0 0 26px rgba(64,128,255,${cardGlow})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                fontSize: 20,
                letterSpacing: 4.5,
                color: "#5A96FF",
                textTransform: "uppercase",
              }}
            >
              Constructors Swing
            </span>
            <span
              style={{
                fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                fontSize: 18,
                letterSpacing: 2.8,
                color: "rgba(196,208,235,0.68)",
                textTransform: "uppercase",
              }}
            >
              Mercedes after Japan
            </span>
          </div>

          <div
            style={{
              minWidth: 78,
              padding: "8px 10px 7px 10px",
              borderRadius: 999,
              border: "1px solid rgba(64,128,255,0.5)",
              background: "rgba(17,31,66,0.7)",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                fontSize: 16,
                letterSpacing: 3,
                color: "#D9E5FF",
                textTransform: "uppercase",
              }}
            >
              Live
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <span
              style={{
                fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                fontSize: 94,
                lineHeight: 0.92,
                letterSpacing: 2,
                color: "#FFFFFF",
              }}
            >
              +{counter}
            </span>
            <span
              style={{
                fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                fontSize: 28,
                letterSpacing: 5,
                color: "rgba(222,232,250,0.8)",
                textTransform: "uppercase",
              }}
            >
              pts clear
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              width: 190,
              paddingBottom: 8,
            }}
          >
            {[
              { label: "Mercedes", value: mercedesBar, color: "#56A8FF" },
              { label: "McLaren", value: mclarenBar, color: "#FF9C54" },
              { label: "Ferrari", value: ferrariBar, color: "#FF5469" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                      fontSize: 15,
                      letterSpacing: 2.2,
                      color: "rgba(216,226,244,0.82)",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                      fontSize: 14,
                      letterSpacing: 2,
                      color: item.color,
                      textTransform: "uppercase",
                    }}
                  >
                    {Math.round(item.value * 100)}
                  </span>
                </div>
                <div
                  style={{
                    height: 7,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${item.value * 100}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${item.color} 0%, rgba(255,255,255,0.88) 100%)`,
                      boxShadow: `0 0 14px ${item.color}`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 10,
          }}
        >
          {[
            { label: "Gap", value: "+45" },
            { label: "Rounds", value: "3" },
            { label: "Status", value: "Lead" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                borderRadius: 12,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "10px 12px 12px 12px",
              }}
            >
              <div
                style={{
                  fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                  fontSize: 14,
                  letterSpacing: 2.5,
                  color: "rgba(192,205,228,0.6)",
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: `${BEBAS_NEUE_FONT_FAMILY}, Impact, sans-serif`,
                  fontSize: 30,
                  lineHeight: 1,
                  letterSpacing: 1.5,
                  color: "#F7FAFF",
                  textTransform: "uppercase",
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── CTA Lift ────────────────────────────────────────────────────────────────
// During the subscribe section, a gold radial glow pulses behind the captions.

const CTALift: React.FC = () => {
  const frame = useCurrentFrame();
  const local = frame - CTA_START;

  const fadeIn = interpolate(local, [0, 20], [0, 1], CLAMP);
  const fadeOut = interpolate(local, [CTA_DURATION - 20, CTA_DURATION], [1, 0], CLAMP);
  const opacity = Math.min(fadeIn, fadeOut);

  // Slow pulse: subtle breathing glow
  const pulse = 0.75 + Math.sin((local / 30) * Math.PI) * 0.25;

  if (local < 0 || local > CTA_DURATION) return null;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: opacity * pulse,
        background:
          "radial-gradient(ellipse 70% 40% at 50% 62%, rgba(232,196,106,0.14) 0%, rgba(232,196,106,0.06) 50%, transparent 75%)",
      }}
    />
  );
};

// ─── Public export ────────────────────────────────────────────────────────────

export const DynamicElements: React.FC = () => {
  return (
    <>
      <TruthCheckScanner />
      <IllusionMeter />
      <SectionDivider />
      <StatCard />
      <UpgradeBoard />
      <FlashCut fromFrame={FLASH_1_FRAME} />
      <FlashCut fromFrame={FLASH_2_FRAME} />
      <CTALift />
      <VerdictPanel />
    </>
  );
};
