import { averageScore, SCORE_SOURCES } from "@/lib/scores";
import type { BestScores, Pick } from "@/lib/types";
import { AverageScore } from "./AverageScore";
import { Poster } from "./Poster";
import { ScoreRow } from "./ScoreRow";

type Props = { pick: Pick; best: BestScores; onRemove: () => void };

export function MovieCard({ pick, best, onRemove }: Props) {
  const { preview, movie } = pick;
  const average = movie ? averageScore(movie.scores) : null;

  // The three rows are shared with the other cards (subgrid), so scores line up
  // even when one title wraps onto more lines than the rest.
  return (
    <article className="row-span-3 grid grid-rows-subgrid" aria-busy={!movie}>
      <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface">
        <Poster src={preview.poster} title={preview.title} sizes="240px" />
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${preview.title}`}
          className="absolute top-2 right-2 grid size-10 cursor-pointer place-items-center rounded-full bg-page/85 text-ink hover:bg-page"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path
              d="M3.5 3.5l9 9m0-9l-9 9"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="pt-3 pb-4">
        <h2 className="leading-snug font-semibold text-pretty wrap-break-word">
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
        <dl>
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
        <p className="py-2.5 text-sm text-muted">
          Loading scores…
        </p>
      )}
    </article>
  );
}
