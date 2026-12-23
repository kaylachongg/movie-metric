"use client";

import { useEffect, useRef, useState } from "react";
import { getJson } from "@/lib/api";
import type { FeaturedSet } from "@/lib/featured";
import type { Movie, SearchResult, Slot } from "@/lib/types";
import { CompareGrid, slotId } from "./CompareGrid";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Landing } from "./Landing";
import { SearchBar } from "./SearchBar";

const MAX_MOVIES = 5;

const emptySlots = (): Slot[] => Array.from({ length: MAX_MOVIES }, () => null);

export function CompareApp() {
  const [slots, setSlots] = useState<Slot[]>(emptySlots);
  // Stays true when every movie is removed, so swapping the only one doesn't
  // throw you back to the landing page.
  const [isComparing, setIsComparing] = useState(false);
  // The "+ Add" slot that was pressed, so the next movie lands there.
  const [target, setTarget] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [featuredMovies, setFeaturedMovies] = useState(
    () => new Map<string, Movie>(),
  );
  const searchInput = useRef<HTMLInputElement>(null);

  const addedIds = slots.flatMap((slot) => (slot ? [slot.preview.id] : []));

  useEffect(() => {
    getJson<{ movies: Movie[] }>("/api/featured")
      .then(({ movies }) =>
        setFeaturedMovies(new Map(movies.map((movie) => [movie.id, movie]))),
      )
      // Without this answer the featured sets show titles instead of posters.
      .catch(() => {});
  }, []);

  function chooseSlot(index: number) {
    setTarget(index);
    searchInput.current?.focus();
  }

  function removeMovie(index: number) {
    setSlots((current) =>
      current.map((slot, i) => (i === index ? null : slot)),
    );
  }

  function goHome() {
    setSlots(emptySlots());
    setTarget(null);
    setError(null);
    setIsComparing(false);
    window.scrollTo(0, 0);
  }

  async function loadScores(preview: SearchResult) {
    // Matching on the id means a movie removed while loading stays removed.
    const update = (next: Slot) =>
      setSlots((current) =>
        current.map((slot) => (slot?.preview.id === preview.id ? next : slot)),
      );
    try {
      const { movie } = await getJson<{ movie: Movie }>(
        `/api/movie/${preview.id}`,
      );
      update({ preview: movie, movie });
    } catch (reason) {
      update(null);
      setError(`${preview.title} wasn't added. ${(reason as Error).message}`);
    }
  }

  function addMovie(preview: SearchResult) {
    const index = target ?? slots.indexOf(null);
    if (index === -1) return;

    setError(null);
    setTarget(null);
    setSlots((current) =>
      current.map((slot, i) => (i === index ? { preview } : slot)),
    );
    if (isComparing) {
      document.getElementById(slotId(index))?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    } else {
      setIsComparing(true);
      window.scrollTo(0, 0);
    }
    loadScores(preview);
  }

  function openSet(set: FeaturedSet) {
    const picks = set.movies.map((listed) => {
      const movie = featuredMovies.get(listed.id);
      return movie
        ? { preview: movie, movie }
        : { preview: { ...listed, poster: null } };
    });

    setError(null);
    setTarget(null);
    setSlots(emptySlots().map((empty, index) => picks[index] ?? empty));
    setIsComparing(true);
    window.scrollTo(0, 0);
    for (const pick of picks) {
      if (!("movie" in pick)) loadScores(pick.preview);
    }
  }

  return (
    <>
      <Header onHome={goHome} />
      <main>
        {isComparing ? (
          <div className="mx-auto max-w-6xl pt-2">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 pb-4 lg:px-8">
              <h1 className="font-display text-2xl tracking-tight sm:text-3xl">
                Your comparison
              </h1>
              <button
                type="button"
                onClick={goHome}
                className="h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-medium hover:border-muted"
              >
                Start over
              </button>
              <p role="alert" className="w-full empty:hidden">
                {error}
              </p>
            </div>
            <CompareGrid
              slots={slots}
              target={target}
              onAdd={chooseSlot}
              onRemove={removeMovie}
            />
          </div>
        ) : (
          <Landing
            slotCount={MAX_MOVIES}
            target={target}
            featuredMovies={featuredMovies}
            onAdd={chooseSlot}
            onOpenSet={openSet}
          />
        )}
      </main>
      <Footer />
      {/* Room for the search bar, which floats over the end of the page. */}
      <div className="h-32" />
      <SearchBar
        inputRef={searchInput}
        addedIds={addedIds}
        isFull={!slots.includes(null)}
        onPick={addMovie}
      />
    </>
  );
}
