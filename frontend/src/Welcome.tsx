import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Wifi } from "lucide-react";
import { Telugu } from "./ui";
import { checkConnection } from "./api";
export function Connection() {
  const [message, set] = useState("");
  async function check() {
    set("Checking…");
    try {
      await checkConnection();
      set("Connected.");
    } catch {
      set("Couldn’t connect. Please try again.");
    }
  }
  return (
    <>
      <button
        disabled={message === "Checking…"}
        className="quiet"
        onClick={check}
      >
        <Wifi />
        Check connection
      </button>
      <p
        className={message === "Connected." ? "connection" : "notice"}
        role="status"
      >
        {message}
      </p>
    </>
  );
}
import { Maya } from "./Maya";
export function Welcome() {
  return (
    <section className="focusbox center">
      <div className="stage">
        <Maya state="greeting" />
      </div>
      <h1>Hi, I’m Maya!</h1>
      <p>
        Let’s speak English together. Start with a short lesson, then try it in
        conversation.
      </p>
      <Telugu>మనమిద్దరం కలిసి ఇంగ్లీష్ మాట్లాడదాం.</Telugu>
      <Link className="primary" to="/">
        Explore the preview <ArrowRight />
      </Link>
      <Connection />
    </section>
  );
}
