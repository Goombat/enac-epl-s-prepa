import { PNG } from "pngjs";

const CHANNEL_THRESHOLD = 24;
const DIFF_COLOR = [255, 190, 72];
const DIFF_ALPHA = 150;

export function createPixelDifference(baselineBuffer, candidateBuffer) {
  const baseline = PNG.sync.read(baselineBuffer);
  const candidate = PNG.sync.read(candidateBuffer);
  if (baseline.width !== candidate.width || baseline.height !== candidate.height) {
    throw new Error("Cannot compare screenshots with different dimensions.");
  }

  const overlay = new PNG({ width: baseline.width, height: baseline.height });
  let changedPixels = 0;
  const totalPixels = baseline.width * baseline.height;

  for (let offset = 0; offset < baseline.data.length; offset += 4) {
    const difference = Math.max(
      Math.abs(baseline.data[offset] - candidate.data[offset]),
      Math.abs(baseline.data[offset + 1] - candidate.data[offset + 1]),
      Math.abs(baseline.data[offset + 2] - candidate.data[offset + 2])
    );
    if (difference < CHANNEL_THRESHOLD) continue;

    changedPixels += 1;
    overlay.data[offset] = DIFF_COLOR[0];
    overlay.data[offset + 1] = DIFF_COLOR[1];
    overlay.data[offset + 2] = DIFF_COLOR[2];
    overlay.data[offset + 3] = DIFF_ALPHA;
  }

  return {
    overlay: changedPixels ? PNG.sync.write(overlay) : null,
    changedPixels,
    totalPixels,
    percentage: totalPixels ? (changedPixels / totalPixels) * 100 : 0
  };
}
