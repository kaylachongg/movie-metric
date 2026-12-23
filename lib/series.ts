import type { SearchResult } from "./types";

// OMDb doesn't say which series a movie belongs to, so it is worked out from
// the title. Series whose titles share no words, such as Batman Begins and The
// Dark Knight, can't be matched this way.

/** Lower case, without accents or punctuation, so titles compare fairly. */
export function normalizeTitle(title: string): string {
  return title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const PART = String.raw`(?:part|chapter|episode|vol\.?|volume)`;
const COUNT = String.raw`(?:\d+|[ivx]+|one|two|three|four|five|six)`;

/** "Toy Story 3", "The Godfather Part II", "The Dark Knight Rises". */
const SEQUEL_ENDING = new RegExp(
  String.raw`[\s,:-]+(?:${PART}\s+${COUNT}|\d+|[ivx]{2,}|v|rises|returns|begins|forever)$`,
  "i",
);

/** The part of a title that its sequels share, such as "Toy Story". */
export function seriesName(title: string): string {
  // The one well-known series with a colon inside its own name.
  const mission = /^mission: impossible/i.exec(title);
  if (mission) return mission[0];

  let name = title.split(/:\s|\s[-–]\s/)[0].trim();
  name = name.replace(SEQUEL_ENDING, "");

  // "Harry Potter and the…", but not "Beauty and the Beast".
  const hero = /^(?!the\s)(\S+\s.+?) and the /i.exec(name);
  if (hero) return hero[1];

  // "Rise of the Planet of the Apes", but not "Dawn of the Dead".
  const story = /^\S+ (?:(?:of|for|from) )?the (\S+ \S+ .+)$/i.exec(name);
  return story ? story[1] : name;
}

const seriesKey = (title: string) =>
  normalizeTitle(seriesName(title)).replace(/^the /, "");

/** Extras that OMDb lists as movies. */
const IS_EXTRA = /making of|behind the scenes|featurette|deleted scenes/i;

/**
 * The movie to suggest next to `picked`: the next one released in its series,
 * or the closest earlier one when there is nothing newer.
 */
export function nextInSeries(
  picked: SearchResult,
  candidates: SearchResult[],
  addedIds: string[],
): SearchResult | null {
  const key = seriesKey(picked.title);
  // A movie named just "Parasite" says nothing about a series, so another movie
  // with exactly that name is more likely to be unrelated.
  const isPlainTitle =
    normalizeTitle(picked.title).replace(/^the /, "") === key;
  const pickedYear = Number.parseInt(picked.year);

  const related = candidates.filter(
    ({ id, title, year, poster }) =>
      poster !== null &&
      !addedIds.includes(id) &&
      !IS_EXTRA.test(title) &&
      !Number.isNaN(Number.parseInt(year)) &&
      seriesKey(title) === key &&
      !(
        isPlainTitle && normalizeTitle(title) === normalizeTitle(picked.title)
      ),
  );

  const yearsAfter = (movie: SearchResult) =>
    Number.parseInt(movie.year) - pickedYear;
  const later = related
    .filter((movie) => yearsAfter(movie) >= 0)
    .sort((a, b) => yearsAfter(a) - yearsAfter(b));
  const earlier = related
    .filter((movie) => yearsAfter(movie) < 0)
    .sort((a, b) => yearsAfter(b) - yearsAfter(a));
  return later[0] ?? earlier[0] ?? null;
}
