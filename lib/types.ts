export type ScoreSource = "imdb" | "rottenTomatoes" | "metacritic";

/** null means the source has no score for this movie. */
export type Scores = Record<ScoreSource, number | null>;

/** The score to beat in a comparison, for the average and for each source. */
export type BestScores = Scores & { average: number | null };

export type SearchResult = {
  id: string;
  title: string;
  year: string;
  poster: string | null;
};

export type Movie = SearchResult & {
  /** MPA rating such as PG-13, or null if unavailable. */
  rated: string | null;
  scores: Scores;
};

/** A filled place in the grid. `movie` is missing while its scores load. */
export type Pick = { preview: SearchResult; movie?: Movie };

export type Slot = Pick | null;
