import type { ReactNode } from "react";
import type { FeaturedSet } from "@/lib/featured";
import type { Movie } from "@/lib/types";
import { FeaturedSets } from "./FeaturedSets";
import { HeroArt } from "./HeroArt";
import { HowItWorks } from "./HowItWorks";

type Props = {
  /** The line-up being built, shown under the introduction. */
  children: ReactNode;
  featuredMovies: Map<string, Movie>;
  onStart: () => void;
  onOpenSet: (set: FeaturedSet) => void;
};

export function Landing({
  children,
  featuredMovies,
  onStart,
  onOpenSet,
}: Props) {
  return (
    <>
      <section className="relative mx-auto grid max-w-6xl items-center gap-x-10 gap-y-8 px-5 pt-4 md:grid-cols-[1fr_1.1fr] lg:px-8">
        <div>
          <h1 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-4xl lg:text-6xl">
            <span className="block whitespace-nowrap">
              Which{" "}
              <span className="bg-linear-to-r from-[#e0452f] to-[#a62a5c] bg-clip-text text-transparent dark:from-[#ff7a5c] dark:to-[#ffc08f]">
                movie
              </span>
            </span>{" "}
            <span className="block whitespace-nowrap">
              comes out{" "}
              <Emoji className="translate-y-[.5em] -rotate-14 max-sm:-translate-x-[1.9em] max-sm:translate-y-[1.2em]">🎬</Emoji>
              <Emoji className="translate-y-[-.08em] rotate-18 max-sm:-translate-x-[1.4em]">🍿</Emoji>
            </span>{" "}
            <span className="block">on top?</span>
          </h1>
          <p className="mt-10 max-w-md sm:mt-5 text-lg text-pretty text-muted">
            Compare up to five movies side by side, with IMDb, Rotten Tomatoes
            and Metacritic scores all in one place.
          </p>
          <div className="mt-6 flex flex-wrap sm:mt-7 gap-3">
            <button
              type="button"
              onClick={onStart}
              className="h-12 cursor-pointer rounded-full bg-ink px-5 font-semibold sm:px-6 text-page hover:opacity-85"
            >
              Start comparing
            </button>
            <a
              href="#featured"
              className="flex h-12 items-center rounded-full border border-line px-5 font-semibold sm:px-6 hover:border-muted"
            >
              Get inspired
            </a>
          </div>
          <p className="mt-5 hidden font-medium text-pretty sm:block">
            No sign-up. No clutter. Just the scores.
          </p>
        </div>
        {/* On phones it tucks in beside the last two lines of the headline, which
            keeps the search bar on the first screen. */}
        <div className="max-sm:absolute max-sm:top-14 max-sm:right-5 max-sm:w-[min(8rem,calc(100vw-16rem))]">
          <HeroArt />
        </div>
      </section>

      {children}
      <FeaturedSets movies={featuredMovies} onOpen={onOpenSet} />
      <HowItWorks />
    </>
  );
}

/**
 * Sits at the end of a line of text, so it can't cover that line's letters. The
 * first one hangs down beside the last line, which is shorter. On phones both
 * move left to stay clear of the projector.
 */
function Emoji({
  className,
  children,
}: {
  className: string;
  children: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`ml-[.06em] inline-block text-[.76em] ${className}`}
    >
      {children}
    </span>
  );
}
