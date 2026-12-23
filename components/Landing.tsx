import type { FeaturedSet } from "@/lib/featured";
import type { Movie } from "@/lib/types";
import { EmptySlot } from "./EmptySlot";
import { FeaturedSets } from "./FeaturedSets";
import { HeroArt } from "./HeroArt";
import { HowItWorks } from "./HowItWorks";

type Props = {
  slotCount: number;
  target: number | null;
  featuredMovies: Map<string, Movie>;
  onAdd: (index: number) => void;
  onOpenSet: (set: FeaturedSet) => void;
};

export function Landing({
  slotCount,
  target,
  featuredMovies,
  onAdd,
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
              onClick={() => onAdd(0)}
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

      <section className="mx-auto max-w-3xl px-5 pt-20 text-center">
        <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
          Build your own comparison
        </h2>
        <p className="mt-2 text-muted">
          Tap a slot, then search for any movie by its title.
        </p>
        <ul className="mt-7 grid grid-cols-5 gap-2 sm:gap-5">
          {Array.from({ length: slotCount }, (_, index) => (
            <li key={index}>
              <EmptySlot
                isTarget={index === target}
                onAdd={() => onAdd(index)}
              />
            </li>
          ))}
        </ul>
      </section>

      <FeaturedSets movies={featuredMovies} onOpen={onOpenSet} />
      <HowItWorks />
    </>
  );
}
