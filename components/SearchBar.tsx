"use client";

import { type KeyboardEvent, type RefObject, useRef, useState } from "react";
import { getJson } from "@/lib/api";
import type { SearchResult } from "@/lib/types";
import { Poster } from "./Poster";

type Props = {
  inputRef: RefObject<HTMLInputElement | null>;
  addedIds: string[];
  isFull: boolean;
  onPick: (result: SearchResult) => void;
};

type SearchState =
  | { status: "idle" | "loading" }
  | { status: "error"; message: string }
  | { status: "done"; results: SearchResult[] };

const TYPING_PAUSE_MS = 400;

export function SearchBar({ inputRef, addedIds, isFull, onPick }: Props) {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState<SearchState>({ status: "idle" });
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapper = useRef<HTMLDivElement>(null);
  const pending = useRef<AbortController | null>(null);

  const results = search.status === "done" ? search.results : [];
  const showPanel = isOpen && search.status !== "idle";
  const showResults = showPanel && results.length > 0;

  function changeQuery(value: string) {
    pending.current?.abort();
    setQuery(value);
    setIsOpen(true);

    const text = value.trim();
    if (text.length < 2) {
      setSearch({ status: "idle" });
      return;
    }

    const controller = new AbortController();
    pending.current = controller;
    setSearch({ status: "loading" });
    // Waiting for a pause in typing avoids spending a lookup on every letter.
    setTimeout(() => runSearch(text, controller.signal), TYPING_PAUSE_MS);
  }

  async function runSearch(text: string, signal: AbortSignal) {
    if (signal.aborted) return;
    try {
      const { results } = await getJson<{ results: SearchResult[] }>(
        `/api/search?q=${encodeURIComponent(text)}`,
        signal,
      );
      if (signal.aborted) return;
      setActive(0);
      setSearch({ status: "done", results });
    } catch (error) {
      if (signal.aborted) return;
      setSearch({ status: "error", message: (error as Error).message });
    }
  }

  function pick(result: SearchResult | undefined) {
    if (!result || isFull || addedIds.includes(result.id)) return;
    changeQuery("");
    // On a phone, closing the keyboard shows the poster landing in its slot.
    if (matchMedia("(pointer: coarse)").matches) inputRef.current?.blur();
    onPick(result);
  }

  function handleFocus() {
    setIsOpen(true);
    // On a phone the results open downwards, so leave room above the keyboard.
    if (matchMedia("(max-width: 639px)").matches) {
      wrapper.current?.scrollIntoView();
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      setIsOpen(false);
    } else if (showResults && event.key === "Enter") {
      event.preventDefault();
      pick(results[active]);
    } else if (
      showResults &&
      (event.key === "ArrowDown" || event.key === "ArrowUp")
    ) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + step + results.length) % results.length;
      setActive(next);
      document
        .getElementById(`result-${next}`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    // Part of the page on phones, where a bar fixed to the bottom can hide behind
    // the browser's own buttons or cover the slots. It floats on wider screens.
    <div
      ref={wrapper}
      className="relative z-10 mt-4 scroll-mt-4 text-left sm:fixed sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:bg-linear-to-t sm:from-page sm:from-70% sm:px-5 sm:pt-6 sm:pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="relative mx-auto max-w-xl">
        {showPanel && (
          <div className="absolute inset-x-0 top-full mt-2 max-h-[min(24rem,38dvh)] overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-lg shadow-black/20 sm:top-auto sm:bottom-full sm:mt-0 sm:mb-2">
            {showResults ? (
              <>
                {isFull && (
                  <p className="px-3 py-2 text-sm text-muted">
                    All 5 slots are full. Remove a movie to add another.
                  </p>
                )}
                <ul id="search-results" role="listbox" aria-label="Movies">
                  {results.map((result, index) => {
                    const isAdded = addedIds.includes(result.id);
                    const isDisabled = isAdded || isFull;
                    return (
                      <li
                        key={result.id}
                        id={`result-${index}`}
                        role="option"
                        aria-selected={index === active}
                        aria-disabled={isDisabled}
                        // Keeps the cursor in the search box while clicking.
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => pick(result)}
                        className={`flex items-center gap-3 rounded-lg p-2 ${
                          index === active ? "bg-raised" : ""
                        } ${isDisabled ? "opacity-60" : "cursor-pointer"}`}
                      >
                        <span className="relative h-14 w-9.5 shrink-0 overflow-hidden rounded bg-raised">
                          <Poster
                            src={result.poster}
                            title={result.title}
                            sizes="38px"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          {result.title}{" "}
                          <span className="text-muted">({result.year})</span>
                        </span>
                        {isAdded && (
                          <span className="pr-1 text-sm text-muted">Added</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : (
              <p className="px-3 py-2.5 text-muted" role="status">
                {search.status === "loading" && "Searching…"}
                {search.status === "error" && search.message}
                {search.status === "done" &&
                  `No movies found for “${query.trim()}”. Check the spelling or try fewer words.`}
              </p>
            )}
          </div>
        )}

        <input
          ref={inputRef}
          type="text"
          enterKeyHint="search"
          role="combobox"
          aria-label="Search for a movie to add"
          aria-expanded={showResults}
          aria-controls="search-results"
          aria-autocomplete="list"
          aria-activedescendant={showResults ? `result-${active}` : undefined}
          autoComplete="off"
          maxLength={100}
          placeholder="Search for a movie to add"
          value={query}
          onChange={(event) => changeQuery(event.target.value)}
          onFocus={handleFocus}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
          className="h-13 w-full rounded-full border border-line bg-raised px-6 text-base text-ink placeholder:text-muted"
        />
      </div>
    </div>
  );
}
