import type { Mood } from "./Maya";
export type SpeechPhase =
  | "ready"
  | "unavailable"
  | "denied"
  | "recording"
  | "processing"
  | "thinking"
  | "speaking"
  | "interrupted"
  | "offline";
export type Transcript = { text: string; uncertainRanges: [number, number][] };
export type Cue = { atMs: number; shape: string; weight: number };
export type AvatarEvent =
  | { kind: "emotion"; state: Mood }
  | { kind: "visemes"; timeline: Cue[] }
  | { kind: "playback"; playing: boolean };
export type TeacherTurn = {
  dialogue: string;
  telugu?: string;
  followUp?: string;
  grammar?: { original: string; revision: string; why: string };
  board?: { kind: "sentence" | "timeline" | "contrast"; parts: string[] };
  events: AvatarEvent[];
};
export interface TeacherAdapter {
  available: boolean;
  respond(
    context: {
      version: number;
      lesson: string;
      stage: string;
      help: string;
      transcript: Transcript;
    },
    signal: AbortSignal,
  ): Promise<TeacherTurn>;
  play(
    turn: TeacherTurn,
    onEvent: (e: AvatarEvent) => void,
    signal: AbortSignal,
  ): Promise<void>;
}
export const controller = new EventTarget();
export function direct(event: AvatarEvent) {
  controller.dispatchEvent(new CustomEvent("cue", { detail: event }));
}
export const poses: Record<Mood, number> = {
  asking: 1,
  demonstrating: 1,
  idle: 2,
  greeting: 0,
  listening: 2,
  thinking: 2,
  explaining: 1,
  speaking: 1,
  encouraging: 0,
  correcting: 1,
  paused: 2,
  celebrating: 3,
  recovery: 2,
};
export type PronunciationSample = {
  word: string;
  segments: { sound: string; cue: string }[];
};
export const comparison: PronunciationSample = {
  word: "west",
  segments: [{ sound: "/w/", cue: "Round your lips before the vowel." }],
};
export type TeachingContext = {
  version: number;
  lesson: string;
  stage: string;
  objective: string;
  concept: string;
  activity: string;
  approvedExamples: string[];
  help: string;
  evidence: { independent: number; assisted: boolean };
  correction: "prompt" | "model" | "explain";
};
export type PlaybackCue = {
  kind: "start" | "pause" | "resume" | "end" | "cancel";
  timeMs: number;
  rate: number;
  visemes?: Cue[];
  phonemes?: Cue[];
};
