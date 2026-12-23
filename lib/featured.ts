import type { SearchResult } from "./types";

export type FeaturedMovie = Pick<SearchResult, "id" | "title" | "year">;

export type FeaturedSet = {
  title: string;
  blurb: string;
  movies: FeaturedMovie[];
};

/**
 * Hand-picked comparisons for the landing page. To change one, copy the movie's
 * id from its IMDb address, such as imdb.com/title/tt0145487. Each movie here
 * costs about one OMDb lookup a day, so keep the list short.
 */
export const FEATURED_SETS: FeaturedSet[] = [
  {
    title: "Battle of the Spider-Men",
    blurb: "Four first outings, four different webs.",
    movies: [
      { id: "tt0145487", title: "Spider-Man", year: "2002" },
      { id: "tt0948470", title: "The Amazing Spider-Man", year: "2012" },
      { id: "tt2250912", title: "Spider-Man: Homecoming", year: "2017" },
      {
        id: "tt4633694",
        title: "Spider-Man: Into the Spider-Verse",
        year: "2018",
      },
    ],
  },
  {
    title: "Asian cinema favourites",
    blurb: "Five modern classics from across the region.",
    movies: [
      { id: "tt6751668", title: "Parasite", year: "2019" },
      { id: "tt0245429", title: "Spirited Away", year: "2001" },
      { id: "tt0118694", title: "In the Mood for Love", year: "2000" },
      { id: "tt0364569", title: "Oldboy", year: "2003" },
      {
        id: "tt0190332",
        title: "Crouching Tiger, Hidden Dragon",
        year: "2000",
      },
    ],
  },
  {
    title: "Movies that make you sing",
    blurb: "Do the critics agree with the crowd?",
    movies: [
      { id: "tt0475293", title: "High School Musical", year: "2006" },
      { id: "tt0795421", title: "Mamma Mia!", year: "2008" },
      { id: "tt3783958", title: "La La Land", year: "2016" },
      { id: "tt1485796", title: "The Greatest Showman", year: "2017" },
      { id: "tt0077631", title: "Grease", year: "1978" },
    ],
  },
  {
    title: "The Godfather trilogy",
    blurb: "Is the second one really the best?",
    movies: [
      { id: "tt0068646", title: "The Godfather", year: "1972" },
      { id: "tt0071562", title: "The Godfather Part II", year: "1974" },
      { id: "tt0099674", title: "The Godfather Part III", year: "1990" },
    ],
  },
  {
    title: "Toy Story, one to four",
    blurb: "See how a series holds up over 24 years.",
    movies: [
      { id: "tt0114709", title: "Toy Story", year: "1995" },
      { id: "tt0120363", title: "Toy Story 2", year: "1999" },
      { id: "tt0435761", title: "Toy Story 3", year: "2010" },
      { id: "tt1979376", title: "Toy Story 4", year: "2019" },
    ],
  },
  {
    title: "The Lord of the Rings",
    blurb: "One trilogy to settle once and for all.",
    movies: [
      {
        id: "tt0120737",
        title: "The Lord of the Rings: The Fellowship of the Ring",
        year: "2001",
      },
      {
        id: "tt0167261",
        title: "The Lord of the Rings: The Two Towers",
        year: "2002",
      },
      {
        id: "tt0167260",
        title: "The Lord of the Rings: The Return of the King",
        year: "2003",
      },
    ],
  },
];
