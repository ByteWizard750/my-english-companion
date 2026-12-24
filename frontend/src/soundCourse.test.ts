import { expect, it } from "vitest";
import { existsSync } from "node:fs";
import { course } from "./soundCourse";
import data from "./v4.json";
it("links every contrast and model to the intended authored clips", () => {
  expect(new Set(course.map((c) => c.id)).size).toBe(20);
  for (const x of course) {
    const lesson = data.lessons[x.unit as keyof typeof data.lessons];
    expect(lesson.model).toBeTruthy();
    expect(existsSync("public/voice/" + x.unit + "-model.mp3")).toBe(true);
    expect(Boolean(x.check)).toBe(!x.audio);
    x.audio?.forEach((index, i) => {
      expect(lesson.sounds[index]).toBe(x.examples[i]);
      expect(existsSync("public/voice/" + x.unit + "-" + index + ".mp3")).toBe(
        true,
      );
    });
  }
});
