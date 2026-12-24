import { averageScore, SCORE_SOURCES } from "@/lib/scores";
import type { BestScores, Pick } from "@/lib/types";
import { AverageScore } from "./AverageScore";
import { Poster } from "./Poster";
import { RemoveButton } from "./RemoveButton";
import { ScoreRow } from "./ScoreRow";

type Props = { pick: Pick; best: BestScores; onRemove: () => void };

export function MovieCard({ pick, best, onRemove }: Props) {
  const { preview, movie } = pick;
  const average = movie ? averageScore(movie.scores) : null;

  // Cards in a row are equally tall and the scores sit at the bottom, so they
  // line up even when one title wraps onto more lines than the rest. Sharing
  // rows with subgrid makes Safari slide the poster over the title.
  return (
    <article className="flex w-full min-w-0 flex-col" aria-busy={!movie}>
      <div className="relative aspect-2/3 w-full shrink-0 overflow-hidden rounded-xl bg-surface">
        <Poster src={preview.poster} title={preview.title} sizes="240px" />
        <RemoveButton title={preview.title} onRemove={onRemove} />
      </div>

      <div className="contrast-block mt-3 flex grow flex-col rounded-xl bg-page/93 px-1 text-ink min-[420px]:px-1.5 sm:px-3">
        <div className="pt-3 pb-4">
          <h2 className="text-sm leading-snug font-semibold sm:text-base text-pretty wrap-break-word">
            {preview.title}{" "}
            <span className="font-normal text-muted">({preview.year})</span>
          </h2>
          {movie && (
            <p
              className="mt-2 inline-block rounded border border-line px-1.5 py-0.5 text-xs text-muted"
              aria-label={`Age rating: ${movie.rated ?? "N/A"}`}
            >
              {movie.rated ?? "N/A"}
            </p>
          )}
        </div>

        {movie ? (
          <dl className="mt-auto pb-1.5">
            <AverageScore
              average={average}
              scores={movie.scores}
              isBest={average !== null && average === best.average}
            />
            {SCORE_SOURCES.map(({ key, ...source }) => (
              <ScoreRow
                key={key}
                source={key}
                {...source}
                score={movie.scores[key]}
                isBest={best[key] !== null && movie.scores[key] === best[key]}
              />
            ))}
          </dl>
        ) : (
          <p className="py-2.5 text-sm text-muted">Loading scores…</p>
        )}
      </div>
    </article>
  );
}
