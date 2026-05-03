import { parseSrt } from "../lib/parseSrt";
import { MIAMI_EMPHASIS_WORDS } from "./miamiScript";

const FPS = 30;

// Raw SRT content from Miami-is-not-race-four-Miami.srt
const MIAMI_SRT = `1
00:00:00,410 --> 00:00:01,610
(Transcribed by TurboScribe. Go Unlimited to remove this message.) Miami is not race four.

2
00:00:02,150 --> 00:00:03,650
Miami is the truth check.

3
00:00:04,370 --> 00:00:05,530
Mercedes came out swinging.

4
00:00:06,090 --> 00:00:09,030
Russell took Australia, Antonelli took China and Japan,

5
00:00:09,490 --> 00:00:12,390
and now Mercedes sits 45 points clear in

6
00:00:12,390 --> 00:00:13,170
the Constructors.

7
00:00:13,550 --> 00:00:14,890
So the story looks finished.

8
00:00:15,570 --> 00:00:16,870
But that is the brake illusion.

9
00:00:17,450 --> 00:00:20,730
F1 disappeared for five weeks after Bahrain and

10
00:00:20,730 --> 00:00:23,630
Saudi were cancelled, and that gap gave every

11
00:00:23,630 --> 00:00:24,910
rival one job.

12
00:00:25,470 --> 00:00:26,810
Close the Mercedes edge.

13
00:00:27,450 --> 00:00:28,990
Here is where it gets serious.

14
00:00:29,490 --> 00:00:31,630
McLaren says Miami and Canada bring a nearly

15
00:00:31,630 --> 00:00:33,590
new car from an aero point of view.

16
00:00:34,390 --> 00:00:36,710
Ferrari and Red Bull tested fresh wing concepts

17
00:00:36,710 --> 00:00:39,250
before flying to the US, so Miami is

18
00:00:39,250 --> 00:00:40,410
not just another weekend.

19
00:00:41,050 --> 00:00:43,110
Therefore, this is the US stress test for

20
00:00:43,110 --> 00:00:44,570
Kimi Antonelli and Mercedes.

21
00:00:45,050 --> 00:00:47,710
Were the first three rounds dominance or just

22
00:00:47,710 --> 00:00:48,430
a head start?

23
00:00:49,550 --> 00:00:52,610
If you want sharp, no-hype F1 breakdowns

24
00:00:52,610 --> 00:00:55,250
in short form, subscribe now because this Miami

25
00:00:55,250 --> 00:00:57,170
weekend can reset the whole season.

26
00:00:57,910 --> 00:00:59,450
Miami is not race four.

27
00:00:59,950 --> 00:01:01,290
Miami is the truth check.

28
00:01:02,130 --> 00:01:02,750
What is your call?

29
00:01:03,030 --> 00:01:05,490
Mercedes hold the line or McLaren slash Ferrari

30
00:01:05,490 --> 00:01:07,110
flip the script this weekend.`;

/** SRT-timed caption chunks, perfectly synced to the voiceover. */
export const MIAMI_SRT_CHUNKS = parseSrt(MIAMI_SRT, FPS, MIAMI_EMPHASIS_WORDS);

/** Total duration: last caption end + 24-frame tail, minimum 60s */
export const MIAMI_SRT_DURATION_IN_FRAMES = (() => {
  const last = MIAMI_SRT_CHUNKS[MIAMI_SRT_CHUNKS.length - 1];
  return Math.max(last.startFrame + last.durationInFrames + 24, 1800);
})();
