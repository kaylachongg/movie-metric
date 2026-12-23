import { useEffect, useState } from "react";
import { getJson } from "./api";
import { nextInSeries, seriesName } from "./series";
import type { SearchResult, Slot } from "./types";

/**
 * The next movie to offer, based on the last one in the line-up. Each series is
 * looked up once per visit, so adding its next movie costs nothing extra.
 */
export function useSuggestion(slots: Slot[]): SearchResult | null {
  const [seriesMovies, setSeriesMovies] = useState(
    () => new Map<string, SearchResult[]>(),
  );

  const picked = slots.flatMap((slot) => (slot ? [slot.preview] : []));
  const last = slots.includes(null) ? picked.at(-1) : undefined;
  const name = last ? seriesName(last.title) : null;
  const isKnown = name !== null && seriesMovies.has(name);

  useEffect(() => {
    if (name === null || isKnown) return;
    const controller = new AbortController();
    getJson<{ results: SearchResult[] }>(
      `/api/series?name=${encodeURIComponent(name)}`,
      controller.signal,
    )
      .then(({ results }) =>
        setSeriesMovies((current) => new Map(current).set(name, results)),
      )
      // Suggestions are a bonus. Without one the slot is simply empty.
      .catch(() => {});
    return () => controller.abort();
  }, [name, isKnown]);

  if (!last || name === null) return null;
  return nextInSeries(
    last,
    seriesMovies.get(name) ?? [],
    picked.map(({ id }) => id),
  );
}
