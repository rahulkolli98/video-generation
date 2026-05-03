export type SrtCaptionChunk = {
  id: number;
  text: string;
  words: string[];
  mode: "normal" | "emphasis";
  startFrame: number;
  durationInFrames: number;
};

/** Convert "HH:MM:SS,mmm" to total seconds */
function parseSrtTime(t: string): number {
  const [hms, ms] = t.split(",");
  const [h, m, s] = hms.split(":").map(Number);
  return h * 3600 + m * 60 + s + Number(ms) / 1000;
}

const TURBO_SCRIBE_RE =
  /\(Transcribed by TurboScribe\.[^)]*\)\s*/gi;

/**
 * Parse raw SRT text into timed caption chunks ready for Remotion Sequences.
 *
 * - Strips TurboScribe watermark from entry 1.
 * - Marks an entry as "emphasis" when it has ≤ 3 words AND contains an
 *   emphasis word — otherwise "normal".
 */
export function parseSrt(
  srtContent: string,
  fps: number,
  emphasisWords: string[] = [],
): SrtCaptionChunk[] {
  const emphasisSet = new Set(emphasisWords.map((w) => w.toLowerCase()));

  // SRT blocks are separated by blank lines
  const blocks = srtContent.trim().split(/\n\s*\n/);
  const chunks: SrtCaptionChunk[] = [];

  for (const block of blocks) {
    const lines = block.trim().split("\n");
    if (lines.length < 2) continue;

    const timeLine = lines.find((l) => l.includes("-->"));
    if (!timeLine) continue;

    const [startStr, endStr] = timeLine.split("-->").map((s) => s.trim());
    const startSeconds = parseSrtTime(startStr);
    const endSeconds = parseSrtTime(endStr);

    // Collect text lines (skip index number and timestamp line)
    const textLines = lines.filter(
      (l) => !l.includes("-->") && !/^\d+$/.test(l.trim()),
    );
    const rawText = textLines.join(" ").replace(TURBO_SCRIBE_RE, "").trim();
    if (!rawText) continue;

    const words = rawText.split(/\s+/).filter(Boolean);
    const wordNorms = words.map((w) => w.toLowerCase().replace(/[^a-z]/g, ""));
    const isEmphasis =
      words.length <= 3 && wordNorms.some((w) => emphasisSet.has(w));

    chunks.push({
      id: chunks.length,
      text: rawText,
      words,
      mode: isEmphasis ? "emphasis" : "normal",
      startFrame: Math.round(startSeconds * fps),
      durationInFrames: Math.max(6, Math.round((endSeconds - startSeconds) * fps)),
    });
  }

  return chunks;
}
