import { describe, expect, it } from "vitest";
import { prependRecentLesson } from "@/lib/history";

describe("recent lesson history", () => {
  it("moves a revisited lesson to the front without duplicates", () => {
    expect(prependRecentLesson(["m2/l1", "m1/l1"], "m1/l1")).toEqual([
      "m1/l1",
      "m2/l1",
    ]);
  });

  it("keeps the history limited to eight lessons", () => {
    const recent = Array.from({ length: 8 }, (_, index) => `m${index + 1}/l1`);
    expect(prependRecentLesson(recent, "m9/l1")).toHaveLength(8);
    expect(prependRecentLesson(recent, "m9/l1")[0]).toBe("m9/l1");
  });
});