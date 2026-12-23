import type { ScoreSource } from "@/lib/types";

/**
 * Small drawings made for this site. They hint at each source without copying
 * its logo, so keep them that way if you redraw one.
 */
const DRAWINGS: Record<ScoreSource, React.ReactNode> = {
  // A gold star, for ratings given by viewers.
  imdb: (
    <>
      <circle cx="16" cy="16" r="15" fill="#2a2415" />
      <path
        d="M16 5.5l3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L16 22.1l-6.5 3.5 1.3-7.3-5.3-5.1 7.3-1z"
        fill="#f5c93b"
        stroke="#f5c93b"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M16 5.5v16.6l6.5 3.5-1.3-7.3 5.3-5.1-7.3-1z" fill="#d99a1c" />
    </>
  ),
  // A tomato.
  rottenTomatoes: (
    <>
      <path
        d="M16 9.5C23.5 5.8 30 10.6 29.5 18 29 25.5 23.5 29.5 16 29.500S3 25.5 2.5 18C2 10.6 8.5 5.8 16 9.500z"
        fill="#e8402f"
      />
      <path
        d="M29.5 18C29 25.5 23.5 29.5 16 29.500c-4 0-7.4-1.1-9.8-3.2 9.3 2.1 18.2-2.8 19.4-15.8 2.7 1.5 4.1 4.2 3.9 7.500z"
        fill="#b92a26"
      />
      <path
        d="M16 10.500c-2.8 3-5.6 3.5-8.5 2.3 2-.9 3.2-2.2 4-4.1-1.7-.6-3-.5-4.4.1C8.8 6.3 11.5 5.7 14.3 7L14 2.500l3.3-.6.3 5c2.6-1.7 5.4-1.5 7.5.5-1.7-.1-3 .2-4.3 1 1.2 1.7 2.6 2.7 4.5 3.2-3.4 1.7-6.4 1.3-9.3-1.100z"
        fill="#3f8f46"
      />
      <ellipse
        cx="8.5"
        cy="17"
        rx="1.7"
        ry="3"
        fill="#ff8a75"
        transform="rotate(18 8.5 17)"
      />
    </>
  ),
  // A dial running from low to high, for a score weighed up from many critics.
  metacritic: (
    <>
      <circle cx="16" cy="16" r="15" fill="#17324a" />
      <g fill="none" strokeWidth="4">
        <path d="M7.3 21A10 10 0 0 1 11 7.34" stroke="#e8574a" />
        <path d="M11 7.340A10 10 0 0 1 21 7.34" stroke="#f0c84b" />
        <path d="M21 7.340A10 10 0 0 1 24.7 21" stroke="#58b368" />
      </g>
      <path d="M14.3 17.600L21.5 11l-4.6 8.600z" fill="#fff" />
      <circle cx="15.6" cy="18.6" r="2.2" fill="#fff" />
    </>
  ),
};

type Props = { source: ScoreSource; className?: string };

export function ScoreIcon({ source, className = "size-6" }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {DRAWINGS[source]}
    </svg>
  );
}
