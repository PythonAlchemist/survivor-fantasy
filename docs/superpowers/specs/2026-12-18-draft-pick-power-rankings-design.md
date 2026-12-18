# S51 Draft Pick Power Rankings — Design

Date: 2026-12-18
Status: Approved

## Intent and why

Grade each of the 20 Survivor 51 draft picks on return versus cost, and
settle which selections were steals and which were busts. The season just
ended 343-149-142-111-106, and the margin traces almost entirely to one
pick: Sharonda Cox went 20th of 20 and finished as the season's top scorer
on 144 points. The page exists to make that kind of thing legible.

## Goals

- All 20 picks in one ranked view.
- Rank delta (pick number minus points rank) as the primary grade.
- Actual total points shown alongside, for magnitude.
- Best-undrafted player (Cristian Chavez, 55 pts) drawn as the reference
  line that every pick is measured against.

## Non-goals

- Grading the drafters. The season leaderboard already does that.
- Per-episode trajectory or "stock over time" charting.

## Anti-goals

- Any number that implies a modeled expectation the data cannot support.
  No fitted slot curves, no projected points, no "expected value" column.
  A page that looks rigorous while resting on a curve fitted to the same
  twenty points it grades is a failure even if it ships and renders.

## Constraints

- S51 only. `src/data/teams.ts` (S50) records rosters but no pick order.
- Pick data currently lives outside the app, in
  `docs/draft-archive/s51-draft-raw.json`, and is not imported anywhere.
- The route sits under the existing `[season]` dynamic segment, and the
  navbar is season-scoped, so an S50 visitor can reach it.

## Approaches

**A — Rank delta alone.** Pick number minus points rank. Pure arithmetic,
no statistical claims, directly answers "vs pick number." Rejected on its
own because it discards magnitude: a pick-20 player who edges out #2 by a
single point grades the same +19 as Sharonda nearly doubling the field.

**B — Points over a fitted slot curve.** Rejected. The baseline would have
to be estimated from the same twenty picks being graded, so each pick is
measured against a bar it helped set. Round 4 demonstrates the failure:
its five picks average 36.4, but drop Sharonda and they average 9.5 — she
is three-quarters of her own round's "expectation." Any curve here is
overfitting presented as analysis.

**C — Rank delta plus replacement level. CHOSEN.** Keep A's delta as the
primary grade and sort, show actual points for magnitude, and draw
Cristian's 55 as the reference line. Same inputs as A, no new modeling,
but it converts a statistic into a verdict: a pick was good only if it beat
the player who was available for free. Under this framing only 5 of the 20
picks clear replacement level, which is the page's central finding.

## The how, as decided

- New route `/[season]/draft`, reusing the existing `[season]` segment.
- On S50 the page renders an explanatory empty state rather than a 404,
  because the season-scoped navbar makes it reachable.
- Pick data is promoted out of `docs/` into `src/data/s51/draft.ts` as
  typed data, following the `src/data/s51/*` pattern. The raw JSON stays
  in `docs/draft-archive/` as the archival record.
- A `getDraftGrades(seasonKey)` function is added to `src/lib/scoring.ts`
  alongside the existing `getPlayerScores` / `getTeamScores`, so the page
  stays a thin renderer and the grading logic is testable on its own.
- Navbar gains a "Draft" entry in the season-scoped `sections` list.
- Styling follows the established dark system: `#0a0e17` ground,
  `#F5C518` accent, `tabular-nums` for figures.

## Settled by the builder (recorded calls)

- Cristian appears as a distinct reference row marked "undrafted", set
  apart from the 20 ranked picks rather than ranked among them. He was
  never a pick, so ranking him as one would be a category error.

## Left to the builder

- Exact table-versus-chart treatment, and how the replacement line is
  drawn visually.

## Amendment, 2026-12-18: ranking changed to finish rank

Shipped as approach C, the page sorted by slot delta. In review the league
owner rejected that ordering, correctly: slot delta is bounded above by the
pick number, so pick 1 can score no better than 0 while pick 20 can reach
+19. Early picks could therefore never grade well however good their player
turned out. Mike (pick 1, finished 5th of 20, 79 pts) and Jelly (pick 2,
finished 4th, 84 pts) were rendered in red as busts alongside Brady (pick 4,
finished 12th, 29 pts), which the owner flagged as plainly wrong.

Revised, and now the shipped behaviour:

- **Order is finish rank** — where the player ended up in points among the 20
  drafted — tie-broken by the earlier pick. Pick number is shown alongside and
  is no longer the sort.
- **Slot delta survives as a verdict, not the ranking.** Each pick is graded
  `beat` (delta > 0), `par` (delta within a fifth of the field of its slot,
  so `-4..0` for a 20-pick draft), or `missed` (worse than that). The par band
  exists precisely because an early pick cannot break even by any other route.
- **The replacement waterline is now drawable as the spec first imagined it.**
  Under the delta sort the five above-replacement picks fell at positions 1,
  2, 4, 13 and 14, so no single cut separated them and the reference had to be
  carried by per-row marks. Ordered by finish, and because replacement level
  is a points threshold, those five form one unbroken run at the top — so the
  single labelled divider is restored and the per-row gold rules are dropped
  as redundant.

The anti-goal is unchanged and still honoured: no fitted curve, no projected
points, no modeled expectation. The par band is a stated, fixed fraction of
the field, not an estimate.
