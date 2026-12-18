# Draft Pick Power Rankings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an S51-only `/[season]/draft` page that grades all 20 draft picks by rank delta (pick number minus points rank), measured against the best undrafted player as replacement level.

**Architecture:** Pick data is promoted from `docs/draft-archive/s51-draft-raw.json` into typed data at `src/data/s51/draft.ts` and hung off the existing `Season` record as an optional `draft` field. A pure `getDraftGrades(seasonKey)` in `src/lib/scoring.ts` joins picks to `getPlayerScores` and computes ranks, deltas and replacement level. The page is a thin renderer over that function and returns an empty state for seasons with no draft record.

**Tech Stack:** Next.js 16 (App Router, RSC), React 19, TypeScript, Tailwind v4, vitest (added by this plan — the repo currently has no test runner).

**Spec:** `docs/superpowers/specs/2026-12-18-draft-pick-power-rankings-design.md`

## Global Constraints

- S51 is the only season with a draft record. `src/data/teams.ts` (S50) has rosters but no pick order. Any season without `draft` data must render an explanatory empty state, never a 404 or a crash.
- **No fitted curves, no projected points, no "expected value" column.** This is the spec's anti-goal. Grades derive only from pick number, actual points, and the best undrafted player's total.
- Replacement level is labelled **"best undrafted"**, never "expected" or "baseline" — it is a single player, not a distribution.
- Points ranks are computed among the **20 drafted picks only**. Cristian is the reference row, not a ranked pick.
- Tie rule: **standard competition ranking** — equal points share the better rank, and the next rank skips. Maggie and Lewis both scored 44 and must both show rank 8, with the next player at rank 10.
- Existing visual system: `#0a0e17` ground, `#F5C518` accent, `tabular-nums` on all figures.
- Path alias `@/*` → `./src/*`.

## Review Focus

- **Tied point totals** (Maggie 44, Lewis 44) must share rank 8 via competition ranking, not be ordered by sort stability — pinned in Task 2, Step 1.
- **A season with no draft record** (S50) must render the empty state rather than throwing or 404ing — pinned in Task 2, Step 1 and Task 3, Step 4.
- **A pick naming a playerId absent from the season's players** would silently drop a pick or yield `NaN` points; this is the roster-ID typo class that produces wrong-but-consistent output — pinned in Task 1, Step 1.
- **A season where every castaway was drafted** leaves no replacement player; `replacement` must be `null` and `overReplacement` must be omitted rather than compared against `undefined` — pinned in Task 2, Step 1.
- **Negative point totals** (Aaliyah, −3) must not produce negative bar widths or malformed signs in the UI — pinned in Task 3, Step 2.

---

### Task 1: Draft pick data and types

**Files:**
- Create: `src/data/draft.ts`
- Create: `src/data/s51/draft.ts`
- Create: `vitest.config.ts`
- Create: `src/data/s51/draft.test.ts`
- Modify: `src/data/seasons.ts` (add `draft?` to `Season`, set it on `s51`)
- Modify: `package.json` (add `vitest` devDependency and `test` script)

**Interfaces:**
- Consumes: `s51Players` from `src/data/s51/players.ts`; the raw record at `docs/draft-archive/s51-draft-raw.json`.
- Produces:
  - `interface DraftPick { pickNo: number; round: number; drafter: string; playerId: string }` exported from `src/data/draft.ts`
  - `export const s51Draft: DraftPick[]` from `src/data/s51/draft.ts`, 20 entries ordered by `pickNo`
  - `Season.draft?: DraftPick[]`

- [ ] **Step 1: Write the failing test**

```ts
// src/data/s51/draft.test.ts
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
```

- [ ] **Step 2: Install vitest and add the test script**

Run: `npm install -D vitest`
Add to `package.json` scripts: `"test": "vitest run"`.
Create `vitest.config.ts` resolving the `@` alias to `./src` via `resolve.alias` (do not add `vite-tsconfig-paths`; one alias entry is enough).

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- src/data/s51/draft.test.ts`
Expected: FAIL — cannot resolve `./draft`.

- [ ] **Step 4: Create `DraftPick` in `src/data/draft.ts` and `s51Draft` in `src/data/s51/draft.ts`**

Transcribe all 20 picks from `docs/draft-archive/s51-draft-raw.json`, mapping its `castawayId` field to `playerId` and dropping its `at` timestamp. Keep the raw JSON in `docs/draft-archive/` as the archival record. Head the file with a comment noting the snake draft of 19 September 2026 and that Cristian Chavez went undrafted.

- [ ] **Step 5: Add `draft?: DraftPick[]` to the `Season` interface in `src/data/seasons.ts` and set `draft: s51Draft` on the `s51` season only**

Leave `s50` without the field.

- [ ] **Step 6: Run tests and typecheck**

Run: `npm test && npx tsc --noEmit`
Expected: 4 tests PASS, tsc clean.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/data/draft.ts src/data/s51/draft.ts src/data/s51/draft.test.ts src/data/seasons.ts
git commit -m "Add typed S51 draft pick data and vitest"
```

---

### Task 2: `getDraftGrades` scoring function

**Files:**
- Modify: `src/lib/scoring.ts` (append; do not alter existing exports)
- Create: `src/lib/scoring.test.ts`

**Interfaces:**
- Consumes: `getPlayerScores(seasonKey)` and the private `season(key)` helper, both already in `src/lib/scoring.ts`; `Season.draft` from Task 1.
- Produces:
  ```ts
  export interface DraftGrade {
    pickNo: number;
    round: number;
    drafter: string;
    playerId: string;
    name: string;
    points: number;
    pointsRank: number;          // 1 = top scorer among drafted picks
    slotDelta: number;           // pickNo - pointsRank; positive beat its slot
    overReplacement: number | null; // points - replacement.points; null when no undrafted player
  }
  export interface ReplacementPlayer { playerId: string; name: string; points: number }
  export interface DraftGrades {
    grades: DraftGrade[];        // sorted slotDelta desc, then points desc
    replacement: ReplacementPlayer | null;
    aboveReplacementCount: number;
  }
  export function getDraftGrades(seasonKey: string): DraftGrades | null
  ```
  Returns `null` when the season has no `draft` record.

- [ ] **Step 1: Write the failing test**

```ts
// src/lib/scoring.test.ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/lib/scoring.test.ts`
Expected: FAIL — `getDraftGrades` is not exported.

- [ ] **Step 3: Implement `getDraftGrades(seasonKey: string): DraftGrades | null` in `src/lib/scoring.ts`**

Return `null` when `season(seasonKey).draft` is undefined. Otherwise: rank drafted players by points descending using competition ranking (a tied group all take the index of the group's first member, plus one); take `replacement` as the highest-scoring player in `players` whose id appears in no pick, or `null` if every player was drafted; set `overReplacement` to `null` whenever `replacement` is `null`.

- [ ] **Step 4: Run tests and typecheck**

Run: `npm test && npx tsc --noEmit`
Expected: 8 new tests PASS (12 total), tsc clean.

- [ ] **Step 5: Commit**

```bash
git add src/lib/scoring.ts src/lib/scoring.test.ts
git commit -m "Add getDraftGrades: rank delta and replacement level"
```

---

### Task 3: Draft page, grade table and nav entry

**Files:**
- Create: `src/components/DraftGradeTable.tsx`
- Create: `src/app/[season]/draft/page.tsx`
- Modify: `src/components/Navbar.tsx:10-14` (add `{ path: "/draft", label: "Draft" }` to `sections`)

**Interfaces:**
- Consumes: `getDraftGrades`, `DraftGrades`, `DraftGrade` from Task 2; `getSeason`/`seasonKeys` from `src/data/seasons.ts`.
- Produces: default-exported `DraftGradeTable({ data }: { data: DraftGrades })` and the route segment `/[season]/draft`.

Before writing the component, invoke the `frontend-design` skill: the spec leaves the table-versus-chart treatment and how the replacement line is drawn to the builder, and this is the one task where that judgement applies.

- [ ] **Step 1: Build `DraftGradeTable` in `src/components/DraftGradeTable.tsx`**

One row per pick, sorted as `data.grades` already is. Each row shows pick number, player name, drafter, total points, points rank, and slot delta rendered with an explicit sign (`+19`, `0`, `−8`). Insert a single labelled divider between the last grade with `overReplacement >= 0` and the first below it, reading "best undrafted: {replacement.name}, {replacement.points} pts" — omit the divider entirely when `data.replacement` is `null`. Surface `data.aboveReplacementCount` as the page's headline claim. Steal/bust emphasis uses the `#F5C518` accent for positive deltas and a muted treatment for negative; keep all figures `tabular-nums`.

- [ ] **Step 2: Guard the bar widths against negative totals**

Any proportional bar must scale on `Math.max(0, points)` against the maximum positive total, so Aaliyah's −3 renders as an empty bar rather than a negative width. Render the signed number itself with a true minus sign.

- [ ] **Step 3: Build the route at `src/app/[season]/draft/page.tsx`**

A server component. Export `generateStaticParams` returning every key in `seasonKeys`, matching the sibling routes under `src/app/[season]/`. Call `getDraftGrades(season)`; when it returns `null`, render an empty state explaining that only Survivor 51 has a recorded draft order and linking to that season's page. `notFound()` only for an unknown season key, never for a season without a draft.

- [ ] **Step 4: Verify both states render**

Run: `npx tsc --noEmit && rm -rf .next && npm run build`
Expected: tsc clean; build output lists `/s51/draft` and `/s50/draft` as prerendered SSG paths.
Then run `npm run dev` and confirm by eye: `/s51/draft` shows Sharonda top with `+19` and the divider after Mike, and `/s50/draft` shows the empty state rather than an error.

- [ ] **Step 5: Add the "Draft" nav entry**

In `src/components/Navbar.tsx`, add `{ path: "/draft", label: "Draft" }` to the `sections` array after `/episodes`. The existing `isActive` prefix logic needs no change.

- [ ] **Step 6: Re-run the full check**

Run: `npm test && npx tsc --noEmit && npm run build`
Expected: 12 tests PASS, tsc clean, build succeeds.

- [ ] **Step 7: Commit**

```bash
git add src/components/DraftGradeTable.tsx src/app/[season]/draft/page.tsx src/components/Navbar.tsx
git commit -m "Add draft pick power rankings page"
```

---

## Self-Review

**Spec coverage.** All 20 picks in one ranked view → Task 3 Step 1. Rank delta as primary grade and sort → Task 2 (`slotDelta`, sort order test) and Task 3 Step 1. Actual points for magnitude → Task 2 (`points`), Task 3 Step 1. Replacement reference line → Task 2 (`replacement`, `aboveReplacementCount`) and Task 3 Step 1. S51-only with empty state → Task 1 Step 5, Task 2 Step 1, Task 3 Step 3. Pick data promoted into `src/data/s51/draft.ts` → Task 1 Step 4. `getDraftGrades` in `src/lib/scoring.ts` → Task 2 Step 3. Nav entry → Task 3 Step 5. Dark visual system → Global Constraints and Task 3 Step 1. Anti-goal (no fitted curves) → Global Constraints; no task introduces an expectation column. Cristian as a set-apart reference row, not a ranked pick → Global Constraints and Task 3 Step 1.

**Type consistency.** `playerId` is used throughout; the raw JSON's `castawayId` is mapped once, in Task 1 Step 4, and named in that step. `DraftGrade.overReplacement` is `number | null` in the interface and the Task 2 Step 3 instruction, and the no-undrafted case is stated in both.

**Review Focus coverage.** Ties → Task 2 Step 1. No-draft season → Task 2 Step 1 and Task 3 Step 4. Unknown playerId → Task 1 Step 1. No undrafted player → Task 2 Step 1 (`overReplacement` null contract) and Step 3. Negative totals → Task 3 Step 2 and the Aaliyah assertion in Task 2 Step 1.

**Proportion.** Three tasks over roughly 250 lines of production code. Test bodies are given in full because they pin the exact expected figures, which are the point of the feature; production bodies are specified by signature and the one ranking algorithm the signature does not determine.
