import { FEATURED_SETS } from "@/lib/featured";
import { getMovie, okResponse } from "@/lib/omdb";

const FIVE_MINUTES = 60 * 5;

/**
 * Every featured movie in one answer. Visitors share the saved copy, so the
 * landing page doesn't spend OMDb lookups each time someone opens it.
 */
export async function GET() {
  const ids = FEATURED_SETS.flatMap((set) => set.movies.map(({ id }) => id));
  const lookups = await Promise.allSettled([...new Set(ids)].map(getMovie));
  const movies = lookups.flatMap((lookup) =>
    lookup.status === "fulfilled" ? [lookup.value] : [],
  );

  // The page still works without the missing movies, so try again soon rather
  // than keeping an incomplete answer all day.
  return movies.length === lookups.length
    ? okResponse({ movies })
    : okResponse({ movies }, FIVE_MINUTES);
}
