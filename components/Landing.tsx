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
      <section className="mx-auto grid max-w-6xl items-center gap-x-10 gap-y-8 px-5 pt-4 md:grid-cols-[1fr_1.1fr] lg:px-8">
        <div>
          <h1 className="font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Find the best movie of the bunch
          </h1>
          <p className="mt-5 max-w-md text-lg text-pretty text-muted">
            Put up to 5 movies side by side and compare their IMDb, Rotten
            Tomatoes and Metacritic scores at a glance.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onStart}
              className="h-12 cursor-pointer rounded-full bg-ink px-6 font-semibold text-page hover:opacity-85"
            >
              Start comparing
            </button>
            <a
              href="#featured"
              className="flex h-12 items-center rounded-full border border-line px-6 font-semibold hover:border-muted"
            >
              Get inspired
            </a>
          </div>
        </div>
        <HeroArt />
      </section>

      {children}
      <FeaturedSets movies={featuredMovies} onOpen={onOpenSet} />
      <HowItWorks />
    </>
  );
}
