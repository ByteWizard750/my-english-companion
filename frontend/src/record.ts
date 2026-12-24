// Convert a browser-decoded recording to mono, 16 kHz PCM for a fixed server contract.
export async function encodeTurn(blob: Blob) {
  if (!blob.size || blob.size > 4000000)
    throw Error("No usable audio. Try again in a quiet place.");
  const ctx = new AudioContext({ sampleRate: 16000 });
  try {
    const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
    if (
      decoded.duration < 0.38 ||
      decoded.duration > 20 ||
      decoded.sampleRate !== 16000
    )
      throw Error("Record between one and 19 seconds.");
    const samples = decoded.getChannelData(0);
    const view = new DataView(new ArrayBuffer(44 + samples.length * 2));
    for (const [i, v] of [
      [0, "RIFF"],
      [8, "WAVEfmt "],
      [36, "data"],
    ] as const)
      for (let j = 0; j < v.length; j++) view.setUint8(i + j, v.charCodeAt(j));
    for (const [i, v] of [
      [4, 36 + 2 * samples.length],
      [16, 16],
      [24, 16000],
      [28, 32000],
      [40, 2 * samples.length],
    ])
      view.setUint32(i, v, true);
    for (const [i, v] of [
      [20, 1],
      [22, 1],
      [32, 2],
      [34, 16],
    ])
      view.setUint16(i, v, true);
    let power = 0;
    samples.forEach((x, i) => {
      power += x * x;
      view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true);
    });
    if (power / samples.length < 0.000004)
      throw Error("Too quiet. Move closer to the microphone or type instead.");
    const bytes = new Uint8Array(view.buffer);
    let raw = "";
    for (let i = 0; i < bytes.length; i += 8192)
      raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(raw);
  } finally {
    await ctx.close();
  }
}
