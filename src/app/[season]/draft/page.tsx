import Link from "next/link";
import { notFound } from "next/navigation";

import { getSeason, seasonKeys, seasons } from "@/data/seasons";
import { getDraftGrades } from "@/lib/scoring";
import DraftGradeTable from "@/components/DraftGradeTable";

export function generateStaticParams() {
  return seasonKeys.map((season) => ({ season }));
}

export async function generateMetadata({ params }: { params: Promise<{ season: string }> }) {
  const meta = getSeason((await params).season);
  return { title: meta ? `Draft — ${meta.title}` : "Draft" };
}

export default async function DraftPage({ params }: { params: Promise<{ season: string }> }) {
  const { season } = await params;
  const meta = getSeason(season);
  if (!meta) notFound();

  const data = getDraftGrades(season);
  const withDraft = Object.values(seasons).filter((s) => s.draft);

  return (
    <div>
      <div className="mb-10 pt-4">
        <p className="text-sm font-medium tracking-widest text-[#F5C518] uppercase mb-2">
          Hindsight
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Draft grades
        </h1>
        <p className="text-gray-500 mt-2 max-w-lg">
          {data
            ? `Every ${meta.title} pick ranked by what its player actually returned, set against the slot it cost.`
            : `${meta.title} rosters are on record, but the draft order is not.`}
        </p>
      </div>

      {data ? (
        <DraftGradeTable data={data} />
      ) : (
        <div className="rounded-lg bg-white/[0.02] border border-white/[0.06] p-6">
          <p className="text-white font-medium">No draft order on record for {meta.title}.</p>
          <p className="text-gray-500 mt-2 max-w-prose">
            Grading a pick needs to know when it was made. This season has rosters but no
            pick-by-pick record, so there is nothing to grade against.
          </p>
          {withDraft.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {withDraft.map((s) => (
                <Link
                  key={s.key}
                  href={`/${s.key}/draft`}
                  className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#F5C518] text-black hover:brightness-110 transition"
                >
                  {s.title} draft grades
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
