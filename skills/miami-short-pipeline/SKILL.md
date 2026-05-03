---
name: miami-short-pipeline
description: Build a 1080x1920 Remotion short with SRT-accurate captions, italic content-reactive subtitle styles, and animated F1 data overlays.
---

# Miami Short Pipeline Skill

## Goal
Create a short-form Remotion video with:
- SRT-accurate subtitle timing
- Italic, content-aware subtitle styling
- Dynamic data overlays (counters, bars, scanner cards, verdict panels)
- Stable Windows rendering workflow

## Project Setup
- Composition: `MiamiShort`
- Resolution: `1080x1920`
- FPS: `30`
- Duration: computed from SRT (`MIAMI_SRT_DURATION_IN_FRAMES`)

## Source Of Truth Files
- Script text + emphasis words: `src/data/miamiScript.ts`
- SRT data: `src/data/miamiSrt.ts`
- SRT parsing: `src/lib/parseSrt.ts`
- Caption renderer: `src/components/MiamiCaptionTrack.tsx`
- Dynamic graphics: `src/components/DynamicElements.tsx`
- Main composition: `src/Composition.tsx`
- Font loading: `src/lib/miamiFonts.ts`

## Subtitle System
### Timing
- Parse SRT blocks and convert `HH:MM:SS,mmm` to frame ranges.
- Use `startFrame` + `durationInFrames` from SRT instead of estimated word timing.

### Style
- Subtitles are italicized.
- Emphasis lines use `EB Garamond` italic.
- Normal lines use `Bebas Neue` (with italic styling).
- Content-reactive theming based on subtitle text:
  - Questions: cyan tint + stronger wobble
  - Numeric lines: warm amber tint
  - Team mentions (Mercedes/McLaren/Ferrari/Red Bull): team-colored tint
  - Key terms (`truth`, `illusion`, `serious`, `stress`, `subscribe`, etc.): gold tint

### Motion
- Enter/exit opacity fades
- Slide-in Y motion
- Per-line pulse scale
- Content-based wobble amplitude

## Dynamic Video Elements
- Truth scanner card (`TruthCheckScanner`)
- Illusion risk split meter (`IllusionMeter`)
- Live +45 counter board (`StatCard`) with animated bars
- Upgrade board for McLaren/Ferrari/Red Bull (`UpgradeBoard`)
- Verdict probability panel (`VerdictPanel`)
- Section divider sweep + flash cuts + CTA glow layer

### Readability Controls
- Global overlay scale constant in `DynamicElements.tsx`:
  - `GRAPHIC_SCALE`
- Increase this value to make all overlay cards larger at once.

## Fonts
- Install: `@remotion/google-fonts` pinned to same Remotion version.
- Load fonts in `src/lib/miamiFonts.ts`.
- Gate render until fonts are ready using `delayRender` / `continueRender` in `Composition.tsx`.

## Render Stability (Windows)
### Known Issues Solved
- Node/Webpack hash issue: use OpenSSL legacy provider
- Temp/cache instability: clear `node_modules/.cache` before render
- Version mismatch: all `@remotion/*` packages must be pinned to identical version

### Render Command Pattern
Use PowerShell sequence:
1. Clear cache directory
2. Set `NODE_OPTIONS=--openssl-legacy-provider`
3. Run `remotion render MiamiShort out/miami-gp-2026.mp4`

## Validation Checklist
- `npm run lint` passes (`eslint src && tsc`)
- Studio preview aligns captions with audio
- Dynamic cards do not overlap subtitles excessively
- Render command exports MP4 without timeout or font-loading stalls
