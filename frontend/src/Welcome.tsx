import { useState } from "react";
import { checkConnection } from "./api";
export function Welcome() {
  const [message, setMessage] = useState("");
  const busy = message === "Checking…";
  async function check() {
    setMessage("Checking…");
    try {
      await checkConnection();
      setMessage("Connected.");
    } catch {
      setMessage("Couldn’t connect. Please try again.");
    }
  }
  return (
    <main className="min-h-dvh grid place-items-center px-6 py-12 text-center">
      <section>
        <img
          className="mx-auto mb-8 rounded-2xl shadow-sm"
          src="/icon-192.png"
          width="64"
          height="64"
          alt=""
        />
        <p lang="te" className="text-xl leading-loose text-earth">
          స్వాగతం
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl tracking-tight mt-4">
          My English
          <br />
          Companion
        </h1>
        <p className="mt-6 text-lg leading-relaxed">
          Learn. Practise. Speak with Confidence.
        </p>
        <button
          disabled={busy}
          onClick={check}
          className="mt-10 rounded-full bg-forest text-ivory px-7 py-4 text-lg font-medium shadow-sm hover:bg-emerald-950 motion-safe:transition-colors focus-visible:outline-3 outline-offset-4 outline-earth"
        >
          Check connection
        </button>
        <p role="status" className="mt-4 min-h-8">
          {message}
        </p>
      </section>
    </main>
  );
}
