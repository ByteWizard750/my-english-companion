// Node 22. Headless Chrome, isolated temporary profile, fake media only.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:http";
import { once } from "node:events";

async function probe() {
  const permission = async () =>
    (await navigator.permissions.query({ name: "microphone" })).state;
  const result = {
    secure: isSecureContext,
    permission: await permission(),
    formats: {},
  };
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const context = new AudioContext();
  await context.resume();
  for (const mimeType of [
    "audio/webm;codecs=opus",
    "audio/ogg;codecs=opus",
    "audio/mp4;codecs=mp4a.40.2",
  ]) {
    const row = (result.formats[mimeType] = {
      supported: MediaRecorder.isTypeSupported(mimeType),
    });
    if (!row.supported) continue;
    try {
      const recorder = new MediaRecorder(stream, { mimeType });
      const recorded = new Promise((resolve, reject) => {
        recorder.ondataavailable = (e) => resolve(e.data);
        recorder.onerror = reject;
      });
      recorder.start();
      await new Promise((resolve) => setTimeout(resolve, 850));
      recorder.stop();
      const blob = await recorded;
      row.bytes = blob.size;
      row.actual = blob.type;
      const buffer = await context.decodeAudioData(await blob.arrayBuffer());
      row.seconds = buffer.duration;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      await new Promise((resolve) => {
        source.onended = resolve;
        source.start();
      });
      row.playbackEnded = true;
    } catch (e) {
      row.error = e.name;
    }
  }
  stream.getTracks().forEach((t) => t.stop());
  await context.close();
  return {
    ...result,
    track: stream.getTracks()[0].readyState,
    context: context.state,
  };
}

const server = createServer((req, res) =>
  res.end("<!doctype html><title>Local probe</title>"),
);
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = "http://127.0.0.1:" + server.address().port;
const profile = mkdtempSync(join(tmpdir(), "mec-probe-"));
const chrome = spawn(
  process.env.CHROME ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless",
    "--no-first-run",
    "--disable-background-networking",
    "--mute-audio",
    "--use-fake-device-for-media-stream",
    "--remote-debugging-pipe",
    "--user-data-dir=" + profile,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
);
let id = 0,
  pending = new Map(),
  partial = "";
chrome.stdio[4].on("data", (chunk) => {
  const messages = (partial + chunk).split("\0");
  partial = messages.pop();
  for (const message of messages) {
    const response = JSON.parse(message);
    pending.get(response.id)?.(response);
  }
});
function send(method, params = {}, sessionId) {
  const n = ++id;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error(method + " timed out")), 15000);
    pending.set(n, (r) => {
      clearTimeout(timer);
      pending.delete(n);
      if (r.error || r.result.exceptionDetails)
        reject(Error(JSON.stringify(r.error || r.result.exceptionDetails)));
      else resolve(r.result);
    });
    chrome.stdio[3].write(
      JSON.stringify({ id: n, method, params, sessionId }) + "\0",
    );
  });
}
try {
  const { targetId } = await send("Target.createTarget", { url: origin });
  const { sessionId } = await send("Target.attachToTarget", {
    targetId,
    flatten: true,
  });
  const run = async (expression) =>
    (
      await send(
        "Runtime.evaluate",
        {
          expression,
          awaitPromise: true,
          returnByValue: true,
          userGesture: true,
        },
        sessionId,
      )
    ).result.value;
  for (let i = 0; i < 50 && (await run("location.origin")) !== origin; i++)
    await new Promise((r) => setTimeout(r, 50));
  const set = (setting) =>
    send("Browser.setPermission", {
      permission: { name: "microphone" },
      setting,
      origin,
    });
  await set("denied");
  const denial = await run(
    "navigator.mediaDevices.getUserMedia({audio:true}).then(()=> 'unexpected',e=>e.name)",
  );
  if (denial !== "NotAllowedError") throw Error(denial);
  await set("granted");
  const result = await run("(" + probe.toString() + ")()");
  console.log(
    JSON.stringify(
      {
        date: new Date(),
        browser: (await send("Browser.getVersion")).product,
        configuration:
          "desktop loopback, fake mic, muted, permission simulated",
        denial,
        ...result,
      },
      null,
      2,
    ),
  );
} finally {
  server.close();
  chrome.kill();
  if (chrome.exitCode === null && !chrome.signalCode)
    await once(chrome, "exit");
  rmSync(profile, { recursive: true, force: true, maxRetries: 6 });
}
