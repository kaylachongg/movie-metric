import type { BestScores, Movie, Scores, ScoreSource } from "./types";

export const SCORE_SOURCES: {
  key: ScoreSource;
  label: string;
  /** The top of this source's scale. */
  max: number;
  suffix: string;
  decimals: number;
}[] = [
  { key: "imdb", label: "IMDb", max: 10, suffix: "/10", decimals: 1 },
  {
    key: "rottenTomatoes",
    label: "Rotten Tomatoes",
    max: 100,
    suffix: "%",
    decimals: 0,
  },
  {
    key: "metacritic",
    label: "Metacritic",
    max: 100,
    suffix: "/100",
    decimals: 0,
  },
];

/** Reads the leading number from values like "8.8/10", "87%" and "74". */
export function parseScore(value: string | undefined): number | null {
  const score = Number.parseFloat(value ?? "");
  return Number.isNaN(score) ? null : score;
}

/** A single score says little, so an average needs at least this many. */
export const MIN_SCORES_FOR_AVERAGE = 2;

export function countScores(scores: Scores): number {
  return SCORE_SOURCES.filter(({ key }) => scores[key] !== null).length;
}

/**
 * The plain average of a movie's scores out of 100. IMDb is out of 10, so it is
 * multiplied by 10 first. Missing scores are left out, not counted as zero.
 */
export function averageScore(scores: Scores): number | null {
  if (countScores(scores) < MIN_SCORES_FOR_AVERAGE) return null;

  const outOf100 = SCORE_SOURCES.flatMap(({ key, max }) => {
    const score = scores[key];
    return score === null ? [] : [(score / max) * 100];
  });
  const total = outOf100.reduce((sum, score) => sum + score, 0);
  return Math.round(total / outOf100.length);
}

/**
 * The highest average and the highest score per source. Each stays null until
 * two movies have one, because one score alone has nothing to beat.
 */
export function findBestScores(movies: Movie[]): BestScores {
  const highest = (scores: (number | null)[]) => {
    const values = scores.filter((score) => score !== null);
    return values.length < 2 ? null : Math.max(...values);
  };
  const best = (source: ScoreSource) =>
    highest(movies.map((movie) => movie.scores[source]));

  return {
    average: highest(movies.map((movie) => averageScore(movie.scores))),
    imdb: best("imdb"),
    rottenTomatoes: best("rottenTomatoes"),
    metacritic: best("metacritic"),
  };
}
