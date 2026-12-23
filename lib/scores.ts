import type { Movie, Scores, ScoreSource } from "./types";

export const SCORE_SOURCES: {
  key: ScoreSource;
  label: string;
  suffix: string;
  decimals: number;
}[] = [
  { key: "imdb", label: "IMDb", suffix: "/10", decimals: 1 },
  { key: "rottenTomatoes", label: "Rotten Tomatoes", suffix: "%", decimals: 0 },
  { key: "metacritic", label: "Metacritic", suffix: "/100", decimals: 0 },
];

/** Reads the leading number from values like "8.8/10", "87%" and "74". */
export function parseScore(value: string | undefined): number | null {
  const score = Number.parseFloat(value ?? "");
  return Number.isNaN(score) ? null : score;
}

/**
 * The highest score per source. It stays null until two movies have a score
 * from that source, because one score alone has nothing to beat.
 */
export function findBestScores(movies: Movie[]): Scores {
  const best = (source: ScoreSource) => {
    const values = movies
      .map((movie) => movie.scores[source])
      .filter((score) => score !== null);
    return values.length < 2 ? null : Math.max(...values);
  };

  return {
    imdb: best("imdb"),
    rottenTomatoes: best("rottenTomatoes"),
    metacritic: best("metacritic"),
  };
}
