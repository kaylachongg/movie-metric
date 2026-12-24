import Image from "next/image";

export function Footer() {
  return (
    <footer className="mx-auto mt-20 max-w-6xl px-5 lg:px-8">
      <div className="flex items-start gap-4 border-t border-line pt-6">
        <Image
          src="/film-reel.png"
          alt=""
          width={192}
          height={192}
          unoptimized
          className="size-12 shrink-0 sm:size-14"
        />
        <div>
          <p className="font-medium text-pretty">
            Created by Kayla Chong as a portfolio project.
          </p>
          <p className="mt-2 text-sm text-pretty text-muted">
            Movie data comes from{" "}
            <a
              href="https://www.omdbapi.com"
              className="underline hover:text-ink"
            >
              OMDb
            </a>
            . Movie Metric is not affiliated with IMDb, Rotten Tomatoes or
            Metacritic, and posters belong to their owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
