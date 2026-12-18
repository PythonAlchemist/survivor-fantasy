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

  it("sorts by where the player finished, then by pick number", () => {
    expect(s51().grades.slice(0, 5).map((g) => g.playerId)).toEqual([
      "sharonda",
      "devin",
      "eric",
      "jelly",
      "mike",
    ]);
    expect(s51().grades.at(-1)!.playerId).toBe("aaliyah");
  });

  it("orders a tied pair by the earlier pick", () => {
    const ids = s51().grades.map((g) => g.playerId);
    expect(ids.indexOf("maggie")).toBeLessThan(ids.indexOf("lewis"));
  });

  it("puts every above-replacement pick in one unbroken run at the top", () => {
    const beats = s51().grades.map((g) => g.overReplacement !== null && g.overReplacement >= 0);
    expect(beats.slice(0, 5)).toEqual([true, true, true, true, true]);
    expect(beats.slice(5).some(Boolean)).toBe(false);
  });

  it("describes a pick that outran its slot as ahead, not as a win", () => {
    expect(byPlayer("sharonda").verdict).toBe("ahead");
    expect(byPlayer("eric").verdict).toBe("ahead");
    // Carter and Ori ran ahead of their slots but returned less than the
    // undrafted player, so the slot verdict must stay descriptive: calling
    // either a "win" would contradict the replacement waterline above them.
    expect(byPlayer("carter").verdict).toBe("ahead");
    expect(byPlayer("carter").overReplacement).toBeLessThan(0);
    expect(byPlayer("ori").verdict).toBe("ahead");
    expect(byPlayer("ori").overReplacement).toBeLessThan(0);
  });

  it("calls an early pick that returned near its slot par, not behind", () => {
    expect(byPlayer("mike").slotDelta).toBe(-4);
    expect(byPlayer("mike").verdict).toBe("par");
    expect(byPlayer("jelly").verdict).toBe("par");
    expect(byPlayer("thienan").verdict).toBe("par");
    expect(byPlayer("lewis").verdict).toBe("par");
  });

  it("describes a pick that fell more than a fifth of the field short as behind", () => {
    expect(byPlayer("maggie").slotDelta).toBe(-5);
    expect(byPlayer("maggie").verdict).toBe("behind");
    expect(byPlayer("brady").verdict).toBe("behind");
    expect(byPlayer("aaliyah").verdict).toBe("behind");
  });

  it("grades the worst pick in the draft", () => {
    const a = byPlayer("aaliyah");
    expect(a.points).toBe(-3);
    expect(a.pointsRank).toBe(20);
  });
});
