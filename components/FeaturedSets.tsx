import { FEATURED_SETS, type FeaturedSet } from "@/lib/featured";
import type { Movie } from "@/lib/types";
import { Poster } from "./Poster";

type Props = {
  /** Fills in the posters. Empty until they have loaded. */
  movies: Map<string, Movie>;
  onOpen: (set: FeaturedSet) => void;
};

export function FeaturedSets({ movies, onOpen }: Props) {
  return (
    <section
      id="featured"
      className="mx-auto max-w-6xl scroll-mt-6 px-5 pt-20 lg:px-8"
    >
      <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
        Featured comparisons
      </h2>
      <p className="mt-2 text-muted">
        Hand-picked line-ups to get you started. Open one, then swap movies in
        and out.
      </p>
      <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {FEATURED_SETS.map((set) => (
          <li key={set.title}>
            <button
              type="button"
              onClick={() => onOpen(set)}
              className="group flex h-full w-full cursor-pointer flex-col rounded-2xl bg-surface p-5 text-left transition-colors hover:bg-raised"
            >
              <PosterFan set={set} movies={movies} />
              <span className="mt-5 block text-lg leading-snug font-semibold">
                {set.title}
              </span>
              <span className="mt-1 block text-muted">{set.blurb}</span>
              <span className="mt-auto block pt-4 text-sm font-semibold">
                Compare {set.movies.length} movies
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PosterFan({ set, movies }: { set: FeaturedSet } & Pick<Props, "movies">) {
  const middle = (set.movies.length - 1) / 2;

  return (
    <span className="flex justify-center py-3" aria-hidden="true">
      {set.movies.map(({ id, title }, index) => (
        <span
          key={id}
          style={{
            rotate: `${(index - middle) * 5}deg`,
            translate: `0 ${(index - middle) ** 2 * 3}px`,
          }}
          className="relative -mx-3 aspect-2/3 w-17 overflow-hidden rounded-lg shadow-md shadow-black/40"
        >
          <Poster
            src={movies.get(id)?.poster ?? null}
            title={title}
            sizes="68px"
            fallback={title}
          />
        </span>
      ))}
    </span>
  );
}
