import { describe, it, expect } from "vitest";
import { getDraftGrades } from "./scoring";

const s51 = () => getDraftGrades("s51")!;
const byPlayer = (id: string) => s51().grades.find((g) => g.playerId === id)!;

describe("getDraftGrades", () => {
  it("returns null for a season with no draft record", () => {
    expect(getDraftGrades("s50")).toBeNull();
  });

  it("grades all 20 picks", () => {
    expect(s51().grades).toHaveLength(20);
  });

  it("scores Sharonda as the last pick and the top scorer", () => {
    const s = byPlayer("sharonda");
    expect(s.pickNo).toBe(20);
    expect(s.points).toBe(144);
    expect(s.pointsRank).toBe(1);
    expect(s.slotDelta).toBe(19);
  });

  it("shares a rank between tied totals and skips the next rank", () => {
    expect(byPlayer("maggie").points).toBe(44);
    expect(byPlayer("lewis").points).toBe(44);
    expect(byPlayer("maggie").pointsRank).toBe(8);
    expect(byPlayer("lewis").pointsRank).toBe(8);
    expect(byPlayer("kilby").pointsRank).toBe(10);
    expect(byPlayer("maggie").slotDelta).toBe(-5);
    expect(byPlayer("lewis").slotDelta).toBe(0);
  });

  it("uses the best undrafted player as replacement level", () => {
    expect(s51().replacement).toEqual({ playerId: "cristian", name: "Cristian Chavez", points: 55 });
  });

  it("counts the picks that beat replacement level", () => {
    expect(s51().aboveReplacementCount).toBe(5);
    expect(byPlayer("sharonda").overReplacement).toBe(89);
    expect(byPlayer("mike").overReplacement).toBe(24);
    expect(byPlayer("thienan").overReplacement).toBe(-2);
  });

  it("sorts by slot delta, then by points", () => {
    expect(s51().grades.slice(0, 3).map((g) => g.playerId)).toEqual(["sharonda", "eric", "carter"]);
    expect(s51().grades.at(-1)!.playerId).toBe("brady");
  });

  it("grades the worst pick in the draft", () => {
    const a = byPlayer("aaliyah");
    expect(a.points).toBe(-3);
    expect(a.pointsRank).toBe(20);
  });
});
