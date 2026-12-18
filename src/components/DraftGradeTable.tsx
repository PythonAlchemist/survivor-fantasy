import type { DraftGrades, DraftGrade } from "@/lib/scoring";

/** A true minus sign for negative totals; no plus prefix. */
function figure(n: number): string {
  return n < 0 ? `\u2212${Math.abs(n)}` : String(n);
}

/** A true minus sign for negatives, an explicit plus for positives. */
function signed(n: number): string {
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

function DeltaBar({ delta, max }: { delta: number; max: number }) {
  // Width comes from the magnitude, so it is never negative. Direction is
  // carried by which half of the axis the bar occupies.
  const width = max === 0 ? 0 : (Math.abs(delta) / max) * 100;
  return (
    <div className="relative h-2 w-full" aria-hidden="true">
      <div className="absolute -inset-y-1 left-1/2 w-px bg-white/[0.18]" />
      {delta !== 0 && (
        <div
          className={`absolute inset-y-0 rounded-full ${
            delta > 0 ? "bg-emerald-400/70" : "bg-red-400/60"
          }`}
          style={
            delta > 0
              ? { left: "50%", width: `${width / 2}%` }
              : { right: "50%", width: `${width / 2}%` }
          }
        />
      )}
    </div>
  );
}

function GradeRow({ grade, maxAbsDelta }: { grade: DraftGrade; maxAbsDelta: number }) {
  const beatReplacement = grade.overReplacement !== null && grade.overReplacement >= 0;

  return (
    <li
      className={`grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_10rem_3.5rem_4rem] items-center gap-x-3 sm:gap-x-4 py-3 border-t border-white/[0.06] ${
        beatReplacement ? "border-l-2 border-l-[#F5C518] pl-2 sm:pl-3 -ml-2 sm:-ml-3" : ""
      }`}
    >
      <div className="text-gray-600 text-sm tabular-nums">{grade.pickNo}</div>

      <div className="min-w-0">
        <div className="text-white font-medium truncate">{grade.name}</div>
        <div className="text-gray-500 text-xs">
          {grade.drafter} · round {grade.round} · finished {grade.pointsRank}
          {grade.overReplacement !== null && beatReplacement && (
            <span className="text-[#F5C518]"> · {signed(grade.overReplacement)} over replacement</span>
          )}
        </div>
      </div>

      <div className="hidden sm:block">
        <DeltaBar delta={grade.slotDelta} max={maxAbsDelta} />
      </div>

      <div
        className={`hidden sm:block text-right tabular-nums font-semibold ${
          grade.slotDelta > 0
            ? "text-emerald-400"
            : grade.slotDelta < 0
              ? "text-red-400"
              : "text-gray-500"
        }`}
      >
        {signed(grade.slotDelta)}
      </div>

      <div className="text-right">
        <span className="text-white tabular-nums font-semibold">{figure(grade.points)}</span>
        <span
          className={`sm:hidden ml-2 text-xs tabular-nums ${
            grade.slotDelta > 0
              ? "text-emerald-400"
              : grade.slotDelta < 0
                ? "text-red-400"
                : "text-gray-500"
          }`}
        >
          {signed(grade.slotDelta)}
        </span>
      </div>
    </li>
  );
}

export default function DraftGradeTable({ data }: { data: DraftGrades }) {
  const { grades, replacement, aboveReplacementCount } = data;
  const maxAbsDelta = Math.max(...grades.map((g) => Math.abs(g.slotDelta)), 1);

  return (
    <div>
      {replacement && (
        <div className="mb-8 rounded-lg bg-white/[0.02] border border-white/[0.06] p-4">
          <p className="text-white">
            <span className="text-[#F5C518] font-semibold tabular-nums">
              {aboveReplacementCount} of {grades.length}
            </span>{" "}
            picks returned more than {replacement.name}, who went undrafted and scored{" "}
            <span className="tabular-nums font-semibold">{figure(replacement.points)}</span>. Those
            picks are marked in gold.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Replacement level is one player — the best nobody took — not a projection.
          </p>
        </div>
      )}

      <div className="grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_1fr_10rem_3.5rem_4rem] gap-x-3 sm:gap-x-4 pb-2 text-xs text-gray-600">
        <div>Pick</div>
        <div>Player</div>
        <div className="hidden sm:block">Slot delta</div>
        <div className="hidden sm:block text-right">+/-</div>
        <div className="text-right">Points</div>
      </div>

      <ul className="border-b border-white/[0.06]">
        {grades.map((grade) => (
          <GradeRow key={grade.playerId} grade={grade} maxAbsDelta={maxAbsDelta} />
        ))}
      </ul>

      <p className="text-gray-500 text-sm mt-6 max-w-prose">
        Slot delta is the pick number minus where that player finished in points among the{" "}
        {grades.length} drafted. Pick 20 finishing 1st scores +19. Tied totals share the
        better finish.
      </p>
    </div>
  );
}
