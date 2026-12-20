import catalog from "./catalog-v3.json" with { type: "json" };
export const { version, levels, units, topics, kitchen, policy } = catalog;
export const lessons: Lesson[] = catalog.lessons as Lesson[];
export const repairItems: Record<string, Exercise> =
  catalog.repairItems as Record<string, Exercise>;
export type Exercise = {
  kind:
    | "Translate"
    | "Arrange"
    | "Complete"
    | "Correct"
    | "Build"
    | "Choose"
    | "Transform"
    | "Listen"
    | "Match"
    | "Recall";
  prompt: string;
  accept: string[];
  choices?: string[];
  audio?: string;
  picture?: number;
};
export type Lesson = {
  id: string;
  unit: string;
  title: string;
  objective: string;
  rule: string;
  te: string;
  hint: string;
  blocks: string[];
  labels: string[];
  examples: string[];
  drills: Exercise[];
  questions: string[];
  model: string;
  free: string;
  check: Exercise[];
  returns: Exercise[];
};
