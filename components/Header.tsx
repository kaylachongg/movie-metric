import Image from "next/image";
import { toggleTheme } from "@/lib/theme";

type Props = { onHome: () => void };

export function Header({ onHome }: Props) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
      <button
        type="button"
        onClick={onHome}
        aria-label="Movie Metric by Kayla Chong, home"
        className="flex cursor-pointer items-center gap-3"
      >
        <Image
          src="/logo-black.png"
          alt=""
          width={384}
          height={339}
          unoptimized
          className="h-12 w-auto dark:hidden"
        />
        <Image
          src="/logo-white.png"
          alt=""
          width={384}
          height={339}
          unoptimized
          className="hidden h-12 w-auto dark:block"
        />
        <span className="text-left">
          <span className="block font-display text-xl leading-tight tracking-tight">
            Movie Metric
          </span>
          <span className="block text-sm text-ink/75">by Kayla Chong</span>
        </span>
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Switch between day and night"
        className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-page/70 px-3.5 text-sm font-medium hover:border-muted"
      >
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          <path
            className="dark:hidden"
            d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9z"
            fill="currentColor"
          />
          <g className="hidden dark:block" stroke="currentColor">
            <circle cx="10" cy="10" r="3.6" fill="currentColor" />
            <path
              d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M4 16l1.4-1.4M14.6 5.4L16 4"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <span className="dark:hidden">Night</span>
        <span className="hidden dark:inline">Day</span>
      </button>
    </header>
  );
}
