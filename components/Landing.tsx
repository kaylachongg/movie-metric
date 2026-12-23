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
          <h1 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-4xl lg:text-6xl">
            <span className="block whitespace-nowrap">
              Find the <Emojis list={["🎬", "🎥", "🎞️"]} />
            </span>{" "}
            <span className="block whitespace-nowrap">
              best{" "}
              <span className="bg-linear-to-r from-[#e0452f] to-[#a62a5c] bg-clip-text text-transparent dark:from-[#ff7a5c] dark:to-[#ffc08f]">
                movie
              </span>{" "}
              <Emojis list={["🍿", "📽️"]} />
            </span>{" "}
            <span className="block">of the bunch</span>
          </h1>
          <p className="mt-6 text-xl font-semibold text-pretty">
            Scrolling endlessly for something to watch?
          </p>
          <p className="mt-2 max-w-md text-lg text-pretty text-muted">
            Compare up to 5 films before you waste movie night. IMDb, Rotten
            Tomatoes and Metacritic, side by side.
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
          <p className="mt-5 font-medium text-pretty">
            No sign-up. No clutter. Just the scores.
          </p>
        </div>
        <HeroArt />
      </section>

      {children}
      <FeaturedSets movies={featuredMovies} onOpen={onOpenSet} />
      <HowItWorks />
    </>
  );
}

/** They sit in the line of text, so they can never cover a letter. */
function Emojis({ list }: { list: string[] }) {
  return (
    <span aria-hidden="true" className="ml-[.1em] text-[.68em]">
      {list.map((emoji, index) => (
        <span
          key={emoji}
          className={`mr-[.18em] inline-block ${index % 2 ? "translate-y-[-.12em] rotate-10" : "-rotate-10"}`}
        >
          {emoji}
        </span>
      ))}
    </span>
  );
}
