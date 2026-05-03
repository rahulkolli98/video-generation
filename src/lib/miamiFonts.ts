import { loadFont as loadBebasNeue } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadEbgaramond } from "@remotion/google-fonts/EBGaramond";

const bebasNeue = loadBebasNeue("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const ebGaramondItalic = loadEbgaramond("italic", {
  weights: ["600"],
  subsets: ["latin"],
});

export const BEBAS_NEUE_FONT_FAMILY = bebasNeue.fontFamily;
export const EB_GARAMOND_FONT_FAMILY = ebGaramondItalic.fontFamily;

export const waitForMiamiFonts = async () => {
  await Promise.all([
    bebasNeue.waitUntilDone(),
    ebGaramondItalic.waitUntilDone(),
  ]);
};
