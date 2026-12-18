import { describe, it, expect } from "vitest";
import { s51Draft } from "./draft";
import { s51Players } from "./players";

describe("s51Draft", () => {
  it("records all 20 picks with unique sequential pick numbers", () => {
    expect(s51Draft).toHaveLength(20);
    expect(s51Draft.map((p) => p.pickNo)).toEqual(
      Array.from({ length: 20 }, (_, i) => i + 1)
    );
  });

  it("names only real S51 castaways", () => {
    for (const pick of s51Draft) {
      expect(s51Players[pick.playerId], `unknown playerId: ${pick.playerId}`).toBeDefined();
    }
  });

  it("leaves exactly one castaway undrafted", () => {
    const drafted = new Set(s51Draft.map((p) => p.playerId));
    const undrafted = Object.keys(s51Players).filter((id) => !drafted.has(id));
    expect(undrafted).toEqual(["cristian"]);
  });

  it("assigns four picks to each of the five drafters", () => {
    const counts = new Map<string, number>();
    for (const p of s51Draft) counts.set(p.drafter, (counts.get(p.drafter) ?? 0) + 1);
    expect([...counts.values()]).toEqual([4, 4, 4, 4, 4]);
  });
});
