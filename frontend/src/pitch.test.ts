import { describe, expect, it } from "vitest";
import { contourPath, extractPitchContour } from "./pitch";

function makeSineWavBase64(
  freqHz: number,
  seconds = 0.25,
  sampleRate = 16000,
): string {
  const n = Math.floor(sampleRate * seconds);
  const buf = new Uint8Array(44 + n * 2);
  const view = new DataView(buf.buffer);
  // Minimal RIFF/WAVE header (sample parser reads offset 44+)
  view.setUint32(0, 0x52494646, false);
  view.setUint32(4, 36 + n * 2, true);
  view.setUint32(8, 0x57415645, false);
  view.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const sample = Math.round(
      Math.sin((2 * Math.PI * freqHz * i) / sampleRate) * 16000,
    );
    view.setInt16(44 + i * 2, sample, true);
  }
  let s = "";
  for (const b of buf) s += String.fromCharCode(b);
  return btoa(s);
}

describe("pitch contour", () => {
  it("estimates voiced pitch for a clean sine tone without throwing", () => {
    const points = extractPitchContour(makeSineWavBase64(200), 16000, 12);
    const voiced = points.filter((p) => p.hz !== null);
    expect(voiced.length).toBeGreaterThan(6);
    for (const p of voiced) {
      expect(p.hz!).toBeGreaterThan(175);
      expect(p.hz!).toBeLessThan(225);
    }
    expect(contourPath(points)).toMatch(/^M/);
  });

  it("returns empty path for silence", () => {
    const silent = makeSineWavBase64(0);
    const points = extractPitchContour(silent, 16000, 10);
    expect(points.every((p) => p.hz === null)).toBe(true);
    expect(contourPath(points)).toBe("");
  });
});
