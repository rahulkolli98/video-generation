export type CaptionMode = "normal" | "emphasis";

export type CaptionChunk = {
  id: string;
  text: string;
  words: number;
  mode: CaptionMode;
};

export type ChunkOptions = {
  minWords: number;
  maxWords: number;
  emphasisWords?: string[];
};

const HARD_BREAK_WORDS = new Set(["but", "therefore", "so", "now"]);

const normalize = (word: string) =>
  word
    .toLowerCase()
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");

const isBoundary = (word: string) => /[.!?:,]$/.test(word) || HARD_BREAK_WORDS.has(normalize(word));

const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

export const chunkScript = (script: string, options: ChunkOptions): CaptionChunk[] => {
  const emphasis = new Set((options.emphasisWords ?? []).map((w) => normalize(w)));
  const words = script.replace(/\n+/g, " ").trim().split(/\s+/).filter(Boolean);

  const chunks: CaptionChunk[] = [];
  let current: string[] = [];
  let i = 1;

  const pushNormal = () => {
    if (current.length === 0) {
      return;
    }

    const text = current.join(" ").trim();
    chunks.push({
      id: `c-${i++}`,
      text,
      words: countWords(text),
      mode: "normal",
    });
    current = [];
  };

  for (const word of words) {
    const normalized = normalize(word);
    const shouldEmphasize = emphasis.has(normalized);

    if (shouldEmphasize && current.length >= options.minWords) {
      pushNormal();
      chunks.push({
        id: `c-${i++}`,
        text: normalized.toUpperCase(),
        words: 1,
        mode: "emphasis",
      });
      continue;
    }

    current.push(word);

    if (
      current.length >= options.minWords &&
      (current.length >= options.maxWords || isBoundary(word))
    ) {
      pushNormal();
    }
  }

  if (current.length > 0) {
    if (current.length < options.minWords && chunks.length > 0) {
      const prev = chunks[chunks.length - 1];
      if (prev.mode === "normal") {
        prev.text = `${prev.text} ${current.join(" ")}`.trim();
        prev.words = countWords(prev.text);
      } else {
        pushNormal();
      }
    } else {
      pushNormal();
    }
  }

  return chunks;
};

export const getChunkFrames = (chunk: CaptionChunk, fps: number) => {
  if (chunk.mode === "emphasis") {
    return Math.max(16, Math.round(fps * 0.6));
  }

  const seconds = Math.max(0.9, Math.min(2.1, chunk.words * 0.23));
  return Math.round(seconds * fps);
};
