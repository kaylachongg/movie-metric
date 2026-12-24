import type { SearchResult } from "@/lib/types";
import { Poster } from "./Poster";

type Props = { movie: SearchResult; onAdd: () => void };

/** An empty slot that offers the next movie from the same series. */
export function SuggestedSlot({ movie, onAdd }: Props) {
  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Add ${movie.title} (${movie.year}), suggested`}
      className="group row-span-3 block w-full cursor-pointer self-start text-left"
    >
      <span className="relative grid aspect-2/3 place-items-center overflow-hidden rounded-xl bg-page">
        <span className="absolute inset-0 opacity-40 transition-opacity group-hover:opacity-70">
          <Poster src={movie.poster} title={movie.title} sizes="240px" />
        </span>
        <span className="absolute inset-0 rounded-xl border-2 border-dashed border-muted" />
        <span className="relative rounded-full bg-page px-3 py-1.5 font-medium">
          + Add
        </span>
      </span>
      <span className="mt-3 block text-xs font-medium text-muted">
        Suggested next
      </span>
      <span className="mt-0.5 block text-sm leading-snug text-pretty wrap-break-word">
        {movie.title} <span className="text-muted">({movie.year})</span>
      </span>
    </button>
  );
}
