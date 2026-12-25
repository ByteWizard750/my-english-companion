// Descriptive pitch-contour estimation for local 16 kHz mono 16-bit PCM WAV.
// Produces visual intonation points only — never a pronunciation accuracy score.

export type ContourPoint = { t: number; hz: number | null };

export function extractPitchContour(
  wavBase64: string,
  sampleRate = 16000,
  points = 36,
): ContourPoint[] {
  const binary = atob(wavBase64);
  const bytes = binary.length;
  if (bytes <= 44) return [];
  const totalSamples = Math.floor((bytes - 44) / 2);
  if (totalSamples < 800) return [];

  const samples = new Float32Array(totalSamples);
  for (let i = 0; i < totalSamples; i++) {
    let v =
      binary.charCodeAt(44 + i * 2) | (binary.charCodeAt(45 + i * 2) << 8);
    if (v >= 0x8000) v -= 0x10000;
    samples[i] = v / 32768;
  }

  const frameSize = Math.min(512, totalSamples);
  const hop = Math.max(
    1,
    Math.floor((totalSamples - frameSize) / Math.max(1, points - 1)),
  );
  const minLag = Math.floor(sampleRate / 380); // ~380 Hz upper bound
  const maxLag = Math.floor(sampleRate / 75); // ~75 Hz lower bound
  const out: ContourPoint[] = [];

  for (let p = 0; p < points; p++) {
    const start = Math.min(p * hop, totalSamples - frameSize);
    let energy = 0;
    for (let i = 0; i < frameSize; i++) {
      const s = samples[start + i];
      energy += s * s;
    }
    const rms = Math.sqrt(energy / frameSize);
    if (rms < 0.015) {
      out.push({ t: p / Math.max(1, points - 1), hz: null });
      continue;
    }

    let bestLag = -1;
    let bestCorr = 0;
    for (let lag = minLag; lag <= maxLag && lag < frameSize; lag++) {
      let sum = 0;
      let normA = 0;
      let normB = 0;
      const limit = frameSize - lag;
      for (let i = 0; i < limit; i++) {
        const a = samples[start + i];
        const b = samples[start + i + lag];
        sum += a * b;
        normA += a * a;
        normB += b * b;
      }
      const denom = Math.sqrt(normA * normB);
      const corr = denom > 0 ? sum / denom : 0;
      if (corr > bestCorr) {
        bestCorr = corr;
        bestLag = lag;
      }
    }

    const hz =
      bestCorr > 0.45 && bestLag > 0 ? Math.round(sampleRate / bestLag) : null;
    out.push({ t: p / Math.max(1, points - 1), hz });
  }
  return out;
}

export function contourPath(
  points: ContourPoint[],
  width = 240,
  height = 64,
): string {
  const voiced = points.filter((p) => p.hz !== null) as {
    t: number;
    hz: number;
  }[];
  if (voiced.length < 2) return "";
  const minHz = Math.min(...voiced.map((p) => p.hz));
  const maxHz = Math.max(...voiced.map((p) => p.hz));
  const span = Math.max(40, maxHz - minHz);
  let d = "";
  let penDown = false;
  for (const p of points) {
    if (p.hz === null) {
      penDown = false;
      continue;
    }
    const x = +(p.t * width).toFixed(1);
    const y = +(height - 8 - ((p.hz - minHz) / span) * (height - 16)).toFixed(
      1,
    );
    d += `${penDown ? "L" : "M"}${x} ${y} `;
    penDown = true;
  }
  return d.trim();
}
