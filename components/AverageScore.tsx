import {
  countScores,
  MIN_SCORES_FOR_AVERAGE,
  SCORE_SOURCES,
} from "@/lib/scores";
import type { Scores } from "@/lib/types";
import { BestBadge } from "./BestBadge";

type Props = { average: number | null; scores: Scores; isBest: boolean };

export function AverageScore({ average, scores, isBest }: Props) {
  const count = countScores(scores);

  return (
    <div
      className={`mb-2 rounded-xl border-2 bg-surface px-1 py-2 sm:px-3 dark:bg-page ${isBest ? "border-best" : "border-transparent"}`}
    >
      <dt className="flex min-h-5 items-center justify-between gap-1 text-xs font-medium sm:gap-2 sm:text-sm">
        Average
        {isBest && <BestBadge />}
      </dt>
      <dd>
        {average === null ? (
          <span className="font-display text-3xl sm:text-4xl leading-none text-muted">
            N/A
          </span>
        ) : (
          <span
            className={`font-display text-3xl sm:text-4xl leading-none tabular-nums ${isBest ? "text-best-ink" : ""}`}
          >
            {average}
            <span className="ml-0.5 font-sans text-xs font-normal sm:text-sm text-muted">
              /100
            </span>
          </span>
        )}
        <span className="mt-1 block text-[.6875rem] sm:text-xs text-muted">
          {average === null
            ? `Needs ${MIN_SCORES_FOR_AVERAGE} scores`
            : count === SCORE_SOURCES.length
              ? `From all ${count} scores`
              : `From ${count} of ${SCORE_SOURCES.length} scores`}
        </span>
      </dd>
    </div>
  );
}
