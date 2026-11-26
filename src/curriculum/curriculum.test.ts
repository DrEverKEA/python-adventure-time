import { describe, it, expect } from "vitest";
import { curriculum } from "@/curriculum";
import { SectionSchema } from "@/curriculum/schema";

describe("Curriculum data integrity", () => {
  it("contains at least one section", () => {
    expect(curriculum.length).toBeGreaterThan(0);
  });

  it("validates every section against SectionSchema", () => {
    for (const section of curriculum) {
      const result = SectionSchema.safeParse(section);
      expect(
        result.success,
        JSON.stringify(result.error?.issues, null, 2),
      ).toBe(true);
    }
  });

  it("has unique IDs across all sections, lessons, and exercises", () => {
    const ids = new Set<string>();

    for (const section of curriculum) {
      expect(ids.has(section.id)).toBe(false);
      ids.add(section.id);

      for (const lesson of section.lessons) {
        expect(ids.has(lesson.id)).toBe(false);
        ids.add(lesson.id);

        for (const exercise of lesson.exercises) {
          expect(ids.has(exercise.id)).toBe(false);
          ids.add(exercise.id);
        }
      }
    }
  });
});
