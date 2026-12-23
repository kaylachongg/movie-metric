import { ScoreIcon } from "./ScoreIcon";
import type { ScoreSource } from "@/lib/types";

const STEPS = [
  {
    title: "Search",
    text: "Type a title in the bar at the bottom of the screen.",
  },
  {
    title: "Line them up",
    text: "Add 2 to 5 movies, then press Compare. Swap any of them later.",
  },
  {
    title: "Spot the winner",
    text: "Gold marks the best score in each row and the best average.",
  },
];

const SOURCES: { source: ScoreSource; name: string; text: string }[] = [
  {
    source: "imdb",
    name: "IMDb, out of 10",
    text: "The average rating given by IMDb users.",
  },
  {
    source: "rottenTomatoes",
    name: "Rotten Tomatoes, in %",
    text: "The share of critics who gave the movie a positive review.",
  },
  {
    source: "metacritic",
    name: "Metacritic, out of 100",
    text: "A weighted average of scores from leading critics.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-20 lg:px-8">
      <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
        How it works
      </h2>
      <ol className="mt-7 grid gap-x-10 gap-y-8 sm:grid-cols-3">
        {STEPS.map(({ title, text }, index) => (
          <li key={title}>
            <StepDrawing step={index} />
            <h3 className="mt-4 text-lg font-semibold">
              {index + 1}. {title}
            </h3>
            <p className="mt-1 text-pretty text-muted">{text}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-20 font-display text-2xl tracking-tight sm:text-3xl">
        What the scores mean
      </h2>
      <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-3">
        {SOURCES.map(({ source, name, text }) => (
          <div key={source} className="flex gap-4">
            <ScoreIcon source={source} className="size-11" />
            <div>
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-pretty text-muted">{text}</dd>
            </div>
          </div>
        ))}
      </dl>
      <p className="mt-8 max-w-2xl text-pretty text-muted">
        <strong className="font-semibold text-ink">
          Our average is out of 100.
        </strong>{" "}
        We multiply the IMDb score by 10 so all three use the same scale, then
        take the plain average. A missing score is left out, and a movie needs
        at least 2 scores to get an average.
      </p>
    </section>
  );
}

/** Tiny pictures of the app itself, so each step looks like what you'll see. */
function StepDrawing({ step }: { step: number }) {
  return (
    <svg
      viewBox="0 0 320 150"
      className="w-full rounded-2xl bg-surface"
      aria-hidden="true"
    >
      {step === 0 && (
        <>
          <rect x="40" y="26" width="240" height="50" rx="10" className="fill-raised" />
          <rect x="50" y="34" width="22" height="33" rx="3" fill="#ee5d4a" />
          <rect x="84" y="42" width="120" height="7" rx="3.5" className="fill-muted" />
          <rect x="84" y="55" width="70" height="6" rx="3" className="fill-line" />
          <rect x="40.75" y="88.75" width="238.5" height="36" rx="18" className="fill-page stroke-muted" strokeWidth="1.5" />
          <circle cx="62" cy="105" r="6" fill="none" className="stroke-muted" strokeWidth="2.5" />
          <path d="M66.5 109.5l5 5" className="stroke-muted" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="82" y="103" width="64" height="7" rx="3.5" className="fill-ink" />
          <rect x="150" y="98" width="2" height="17" className="fill-ink" />
        </>
      )}
      {step === 1 && (
        <>
          {["#2b6f86", "#ee5d4a", "#f4b183"].map((color, index) => (
            <rect key={color} x={26 + index * 56} y="39" width="44" height="66" rx="6" fill={color} />
          ))}
          {[3, 4].map((index) => (
            <g key={index} fill="none" className="stroke-muted" strokeWidth="2">
              <rect x={27 + index * 56} y="40" width="42" height="64" rx="6" strokeDasharray="5 4" />
              <path d={`M${48 + index * 56} 65v14m-7-7h14`} strokeLinecap="round" />
            </g>
          ))}
        </>
      )}
      {step === 2 && (
        <>
          {[
            [60, 54],
            [130, 84],
            [200, 66],
          ].map(([x, height]) => (
            <g key={x}>
              <rect
                x={x}
                y={126 - height}
                width="54"
                height={height}
                rx="6"
                className={height === 84 ? "fill-best" : "fill-line"}
              />
            </g>
          ))}
          <path
            d="M157 10l4 8.3 9.1 1.2-6.7 6.3 1.7 9L157 30.4l-8.1 4.4 1.7-9-6.7-6.3 9.1-1.2z"
            className="fill-best"
          />
        </>
      )}
    </svg>
  );
}
