import { describe, expect, it } from "vitest";
import { MODULES } from "@/data/modules";

describe("learning curriculum", () => {
  it("provides all twelve modules with multiple lessons and an exam", () => {
    expect(MODULES).toHaveLength(12);
    for (const module of MODULES) {
      expect(module.lessons.length, module.title).toBeGreaterThanOrEqual(3);
      expect(module.exam.length, module.title).toBeGreaterThan(0);
    }
  });
});