"use client";

import { useRef, useState } from "react";
import { getJson } from "@/lib/api";
import type { Movie, SearchResult, Slot } from "@/lib/types";
import { CompareGrid, slotId } from "./CompareGrid";
import { SearchBar } from "./SearchBar";

const MAX_MOVIES = 5;

export function CompareApp() {
  const [slots, setSlots] = useState<Slot[]>(() =>
    Array.from({ length: MAX_MOVIES }, () => null),
  );
  // The "+ Add" slot that was pressed, so the next movie lands there.
  const [target, setTarget] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  const addedIds = slots.flatMap((slot) => (slot ? [slot.preview.id] : []));

  function chooseSlot(index: number) {
    setTarget(index);
    searchInput.current?.focus();
  }

  function removeMovie(index: number) {
    setSlots((current) =>
      current.map((slot, i) => (i === index ? null : slot)),
    );
  }

  async function addMovie(preview: SearchResult) {
    const index = target ?? slots.indexOf(null);
    if (index === -1) return;

    setError(null);
    setTarget(null);
    setSlots((current) =>
      current.map((slot, i) => (i === index ? { preview } : slot)),
    );
    document.getElementById(slotId(index))?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });

    // Matching on the id means a movie removed while loading stays removed.
    const update = (next: Slot) =>
      setSlots((current) =>
        current.map((slot) => (slot?.preview.id === preview.id ? next : slot)),
      );
    try {
      const { movie } = await getJson<{ movie: Movie }>(
        `/api/movie/${preview.id}`,
      );
      update({ preview, movie });
    } catch (reason) {
      update(null);
      setError(`${preview.title} wasn't added. ${(reason as Error).message}`);
    }
  }

  return (
    <>
      <main className="mx-auto max-w-6xl pt-6 pb-28">
        <header className="flex flex-wrap items-baseline gap-x-4 px-5 pb-5 lg:px-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Movie Metric
          </h1>
          <p className="text-muted">
            Compare the review scores of up to 5 movies.
          </p>
          <p role="alert" className="mt-2 w-full empty:hidden">
            {error}
          </p>
        </header>
        <CompareGrid
          slots={slots}
          target={target}
          onAdd={chooseSlot}
          onRemove={removeMovie}
        />
      </main>
      <SearchBar
        inputRef={searchInput}
        addedIds={addedIds}
        isFull={!slots.includes(null)}
        onPick={addMovie}
      />
    </>
  );
}
