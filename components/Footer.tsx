export function Footer() {
  return (
    <footer className="mx-auto mt-20 max-w-6xl px-5 lg:px-8">
      <p className="border-t border-line pt-6 text-sm text-pretty text-muted">
        Movie data comes from{" "}
        <a href="https://www.omdbapi.com" className="underline hover:text-ink">
          OMDb
        </a>
        . Movie Metric is not affiliated with IMDb, Rotten Tomatoes or
        Metacritic, and posters belong to their owners.
      </p>
    </footer>
  );
}
