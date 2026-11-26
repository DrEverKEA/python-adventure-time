import { z } from "zod";

/**
 * 1. QUIZ EXERCISE
 * Multiple-choice conceptual check (e.g., predicting Python output).
 */
export const QuizExerciseSchema = z.object({
  id: z.string().min(1),
  type: z.literal("quiz"),
  prompt: z.string().min(1),
  codeSnippet: z.string().optional(),
  options: z
    .array(z.string().min(1))
    .min(2, "A quiz must have at least 2 options"),
  correctIndex: z.number().int().min(0),
  explanation: z.string().min(1),
});

/**
 * 2. CODE CHALLENGE EXERCISE
 * Interactive Python editor graded by hidden asserts in Pyodide.
 */
export const CodeExerciseSchema = z.object({
  id: z.string().min(1),
  type: z.literal("code"),
  prompt: z.string().min(1),
  starterCode: z.string(),
  solutionCode: z.string().min(1),
  testCode: z.string().min(1),
  hints: z.array(z.string().min(1)).default([]),
});

/**
 * 3. ALGORITHM VISUALIZER EXERCISE
 * Snapshot-driven step-by-step animation (like Two Pointers / Sorting).
 */
export const VisualizerStepSchema = z.object({
  activeLine: z.number().int().min(1), // 1-indexed to match code display
  array: z.array(z.union([z.string(), z.number()])),
  pointers: z.record(z.string(), z.number().int().min(0)).optional(), // e.g., { l: 0, r: 4 }
  highlightedIndices: z.array(z.number().int().min(0)).optional(),
  explanation: z.string().min(1),
});

export const VisualizerExerciseSchema = z.object({
  id: z.string().min(1),
  type: z.literal("visualizer"),
  prompt: z.string().min(1),
  codeLines: z.array(z.string()).min(1),
  steps: z.array(VisualizerStepSchema).min(1),
});

/**
 * DISCRIMINATED UNION OF ALL EXERCISE TYPES
 * Adding a new exercise type later (e.g., 'parsons-puzzle') is just adding 1 entry here.
 */
export const ExerciseSchema = z
  .discriminatedUnion("type", [
    QuizExerciseSchema,
    CodeExerciseSchema,
    VisualizerExerciseSchema,
  ])
  .superRefine((exercise, ctx) => {
    // Business rule: Quiz correctIndex must point to an actual option
    if (
      exercise.type === "quiz" &&
      exercise.correctIndex >= exercise.options.length
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["correctIndex"],
        message: `correctIndex (${exercise.correctIndex}) is out of bounds for ${exercise.options.length} options`,
      });
    }
  });

/**
 * LESSON SCHEMA
 * A single node on the Adventure Map (e.g., "Variables & Print").
 */
export const LessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  xpReward: z.number().int().positive(),
  exercises: z.array(ExerciseSchema).min(1),
});

/**
 * SECTION SCHEMA
 * A full chapter/world on the Adventure Map (e.g., "Section 1: Python Foundations").
 */
export const SectionSchema = z.object({
  id: z.string().min(1),
  order: z.number().int().positive(),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  lessons: z.array(LessonSchema).min(1),
});

/**
 * INFERRED TYPESCRIPT TYPES
 * Zero duplication: if you update a schema above, these types update automatically.
 */
export type QuizExercise = z.infer<typeof QuizExerciseSchema>;
export type CodeExercise = z.infer<typeof CodeExerciseSchema>;
export type VisualizerStep = z.infer<typeof VisualizerStepSchema>;
export type VisualizerExercise = z.infer<typeof VisualizerExerciseSchema>;
export type Exercise = z.infer<typeof ExerciseSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type Section = z.infer<typeof SectionSchema>;
