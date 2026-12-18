import type { DraftGrades, DraftGrade } from "@/lib/scoring";

/** A true minus sign for negative totals; no plus prefix. */
function figure(n: number): string {
  return n < 0 ? `−${Math.abs(n)}` : String(n);
}

/** A true minus sign for negatives, an explicit plus for positives. */
function signed(n: number): string {
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

/** 1st, 2nd, 3rd, 4th... */
function ordinal(n: number): string {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}

// Descriptive, not evaluative. Running ahead of your slot is a direction, not a
// win: a late pick can be ahead of its slot and still have returned less than
// the undrafted player. Whether a pick was good is replacement level's job.
const VERDICT = {
  ahead: { mark: "▲", label: "ahead of its slot", className: "text-emerald-400" },
  par: { mark: "·", label: "par for its slot", className: "text-gray-400" },
  behind: { mark: "▼", label: "behind its slot", className: "text-red-400" },
} as const;

const GRID =
  "grid grid-cols-[3rem_1fr_auto] sm:grid-cols-[3.5rem_1fr_4rem_5.5rem_4rem] gap-x-3 sm:gap-x-4";

function GradeRow({ grade }: { grade: DraftGrade }) {
  const verdict = VERDICT[grade.verdict];

  return (
    <li className={`${GRID} items-center py-3 border-t border-white/[0.06]`}>
      <div className="text-white tabular-nums font-semibold text-sm">
        {ordinal(grade.pointsRank)}
      </div>

      <div className="min-w-0">
        <div className="text-white font-medium truncate">{grade.name}</div>
        <div className="text-gray-500 text-xs">
          {grade.drafter} · pick {grade.pickNo} · round {grade.round}
          {grade.overReplacement !== null && grade.overReplacement >= 0 && (
            <span className="text-[#F5C518]">
              {" "}
              · {signed(grade.overReplacement)} over replacement
            </span>
          )}
        </div>
      </div>

      <div className="hidden sm:block text-right text-gray-500 tabular-nums text-sm">
        {grade.pickNo}
      </div>

      <div className={`hidden sm:flex items-baseline gap-1.5 ${verdict.className}`}>
        <span aria-hidden="true" className="text-[10px]">
          {verdict.mark}
        </span>
        <span className="tabular-nums font-semibold text-sm">{signed(grade.slotDelta)}</span>
        <span className="sr-only">{verdict.label}</span>
      </div>

      <div className="text-right">
        <span className="text-white tabular-nums font-semibold">{figure(grade.points)}</span>
        <span className={`sm:hidden ml-2 text-xs tabular-nums ${verdict.className}`}>
          {signed(grade.slotDelta)}
        </span>
      </div>
    </li>
  );
}

export default function DraftGradeTable({ data }: { data: DraftGrades }) {
  const { grades, replacement, aboveReplacementCount } = data;

  // Grades are ordered by finish and replacement level is a points threshold, so
  // every pick that cleared it forms one unbroken run at the top. That is what
  // makes a single waterline an honest way to draw it.
  const beatReplacement = (g: DraftGrade) => g.overReplacement !== null && g.overReplacement >= 0;
  const waterline = replacement ? grades.filter(beatReplacement).length : -1;

  return (
    <div>
      {replacement && (
        <div className="mb-8 rounded-lg bg-white/[0.02] border border-white/[0.06] p-4">
          <p className="text-white">
            <span className="text-[#F5C518] font-semibold tabular-nums">
              {aboveReplacementCount} of {grades.length}
            </span>{" "}
            picks returned more than {replacement.name}, who went undrafted and scored{" "}
            <span className="tabular-nums font-semibold">{figure(replacement.points)}</span>.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Replacement level is one player — the best nobody took — not a projection.
          </p>
        </div>
      )}

      <div className={`${GRID} pb-2 text-xs text-gray-600`}>
        <div>Finish</div>
        <div>Player</div>
        <div className="hidden sm:block text-right">Pick</div>
        <div className="hidden sm:block">vs slot</div>
        <div className="text-right">Points</div>
      </div>

      <ul className="border-b border-white/[0.06]">
        {grades.map((grade, i) => [
          i === waterline ? (
            <li
              key="waterline"
              className="border-t border-[#F5C518]/30 pt-2 pb-1 text-[11px] text-[#F5C518]/80"
            >
              Below this line, the pick returned less than the player nobody drafted
            </li>
          ) : null,
          <GradeRow key={grade.playerId} grade={grade} />,
        ])}
      </ul>

      <p className="text-gray-500 text-sm mt-6 max-w-prose">
        Picks are ordered by where their player finished in points. &ldquo;vs slot&rdquo; is
        the pick number minus that finish, so pick 20 finishing 1st is +19. An early pick
        that lands within {Math.ceil(grades.length / 5)} places of its slot counts as par,
        because pick 1 can do no better than break even. Tied totals share the better
        finish, so two players can both read 8th.
      </p>
      <p className="text-gray-500 text-sm mt-3 max-w-prose">
        Running ahead of your slot and beating replacement are different tests. A late pick
        can clear the first and still fail the second — Ori went 17th and finished 13th, so
        he is ahead of his slot, and he still returned less than the player nobody drafted.
      </p>
    </div>
  );
}
