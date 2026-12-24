import { parseScore } from "./scores";
import { normalizeTitle } from "./series";
import type { Movie, SearchResult } from "./types";

// Only the API routes import this file, so the key never reaches the browser.

const OMDB_URL = "https://www.omdbapi.com/";
const ONE_DAY = 60 * 60 * 24;

type OmdbTitle = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster?: string;
};

type OmdbMovie = OmdbTitle & {
  Rated?: string;
  Ratings?: { Source: string; Value: string }[];
  imdbRating?: string;
  Metascore?: string;
};

/** An error whose message is safe and useful to show on the page. */
class OmdbError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

class NoMatchError extends OmdbError {
  constructor(readonly tooManyResults: boolean) {
    super("We couldn't find that movie.", 404);
  }
}

async function callOmdb<T>(
  params: Record<string, string>,
  cache: { revalidate: number },
): Promise<T> {
  const apiKey = process.env.OMDB_API_KEY?.trim();
  if (!apiKey) {
    throw new OmdbError(
      "The OMDb key is missing. Add OMDB_API_KEY, then restart or redeploy the app.",
      500,
    );
  }

  let data: { Response?: string; Error?: string };
  try {
    const query = new URLSearchParams({ apikey: apiKey, ...params });
    const response = await fetch(`${OMDB_URL}?${query}`, {
      signal: AbortSignal.timeout(8000),
      next: cache,
    });
    // OMDb explains key and limit problems in the body of a 401.
    data = await response.json();
  } catch {
    throw new OmdbError(
      "The movie database isn't responding. Try again in a moment.",
      502,
    );
  }

  if (data.Response === "True") return data as T;

  const reason = data.Error ?? "";
  if (/limit/i.test(reason)) {
    throw new OmdbError(
      "Today's free movie lookups are used up. Try again tomorrow.",
      429,
    );
  }
  if (/api key/i.test(reason)) {
    throw new OmdbError(
      "OMDb didn't accept the key. Check OMDB_API_KEY, and that you clicked the activation link in OMDb's email.",
      500,
    );
  }
  if (/not found|too many results|incorrect imdb id/i.test(reason)) {
    throw new NoMatchError(/too many/i.test(reason));
  }
  throw new OmdbError("The movie database had a problem. Try again.", 502);
}

/** OMDb writes "N/A" for anything it doesn't have. */
function valueOrNull(value: string | undefined): string | null {
  return value && value !== "N/A" ? value : null;
}

function toSearchResult(item: OmdbTitle): SearchResult {
  return {
    id: item.imdbID,
    title: item.Title,
    year: item.Year,
    poster: valueOrNull(item.Poster),
  };
}

async function listMovies(query: string): Promise<SearchResult[]> {
  const data = await callOmdb<{ Search: OmdbTitle[] }>(
    { s: query, type: "movie" },
    { revalidate: ONE_DAY },
  );
  // OMDb sometimes lists the same movie twice.
  const byId = new Map(data.Search.map((item) => [item.imdbID, item]));
  return [...byId.values()].map(toSearchResult);
}

/** One OMDb search. No match is an empty list, not an error. */
export async function findByTitle(query: string): Promise<SearchResult[]> {
  try {
    return await listMovies(query);
  } catch (error) {
    if (error instanceof NoMatchError) return [];
    throw error;
  }
}

/** With this many posters, a search has clearly found what it was after. */
const ENOUGH_POSTERS = 5;

function isGoodEnough(query: string, results: SearchResult[]): boolean {
  const withPoster = results.filter(({ poster }) => poster !== null);
  return (
    withPoster.length >= ENOUGH_POSTERS ||
    withPoster.some(
      ({ title }) => normalizeTitle(title) === normalizeTitle(query),
    )
  );
}

/**
 * OMDb matches whole words, so "planet of the ape" misses every "Apes" movie.
 * This treats the last word as unfinished.
 */
async function findUnfinished(query: string): Promise<SearchResult[]> {
  // OMDb accepts a * for "any ending", but doesn't document it.
  const wildcard = await findByTitle(`${query}*`);
  if (wildcard.some(({ poster }) => poster !== null)) return wildcard;

  // Otherwise search without the last word and match its start here.
  const words = normalizeTitle(query).split(" ");
  const lastWord = words.pop();
  if (!lastWord || words.length === 0) return wildcard;
  const shorter = await findByTitle(query.replace(/\s+\S+$/, ""));
  return shorter.filter(({ title }) =>
    normalizeTitle(title)
      .split(" ")
      .some((word) => word.startsWith(lastWord)),
  );
}

const postersFirst = (results: SearchResult[]) => [
  ...results.filter(({ poster }) => poster !== null),
  ...results.filter(({ poster }) => poster === null),
];

/** Uses one OMDb lookup, or up to three when the first finds little. */
export async function searchMovies(query: string): Promise<SearchResult[]> {
  let results: SearchResult[] = [];
  try {
    results = await listMovies(query);
  } catch (error) {
    if (!(error instanceof NoMatchError)) throw error;
    if (error.tooManyResults) return findExact(query);
  }

  if (!isGoodEnough(query, results)) {
    try {
      // The first search only found odd matches, so they go last.
      const byId = new Map(
        [...(await findUnfinished(query)), ...results].map((movie) => [
          movie.id,
          movie,
        ]),
      );
      results = [...byId.values()];
    } catch (error) {
      // The extra lookups are a bonus, so keep whatever was already found.
      if (results.length === 0) throw error;
    }
  }
  return postersFirst(results);
}

/**
 * OMDb refuses to search very short titles such as "Up" or "It", but it can
 * still look one up by its exact name.
 */
async function findExact(title: string): Promise<SearchResult[]> {
  try {
    const movie = await callOmdb<OmdbTitle>(
      { t: title, type: "movie" },
      { revalidate: ONE_DAY },
    );
    return [toSearchResult(movie)];
  } catch (error) {
    if (error instanceof NoMatchError) return [];
    throw error;
  }
}

export async function getMovie(id: string): Promise<Movie> {
  const data = await callOmdb<OmdbMovie>({ i: id }, { revalidate: ONE_DAY });
  const rating = (source: string) =>
    data.Ratings?.find((item) => item.Source === source)?.Value;

  return {
    ...toSearchResult(data),
    rated: valueOrNull(data.Rated),
    scores: {
      imdb: parseScore(data.imdbRating),
      rottenTomatoes: parseScore(rating("Rotten Tomatoes")),
      metacritic: parseScore(data.Metascore),
    },
  };
}

/** Lets Vercel reuse an answer, for a day by default, to save OMDb lookups. */
export function okResponse(body: object, seconds = ONE_DAY): Response {
  return Response.json(body, {
    headers: { "Cache-Control": `public, s-maxage=${seconds}` },
  });
}

export function errorResponse(error: unknown): Response {
  if (error instanceof OmdbError) {
    return Response.json({ error: error.message }, { status: error.status });
  }
  console.error(error);
  return Response.json(
    { error: "Something went wrong. Try again." },
    { status: 500 },
  );
}
