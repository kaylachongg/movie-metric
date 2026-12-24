import type { ScoreSource } from "@/lib/types";
import { BestBadge } from "./BestBadge";
import { ScoreIcon } from "./ScoreIcon";

type Props = {
  source: ScoreSource;
  label: string;
  score: number | null;
  suffix: string;
  decimals: number;
  isBest: boolean;
};

export function ScoreRow({
  source,
  label,
  score,
  suffix,
  decimals,
  isBest,
}: Props) {
  return (
    <div className="border-t border-line py-1.5">
      <dt className="text-[.6875rem] whitespace-nowrap text-muted sm:text-xs">
        {label}
      </dt>
      <dd className="flex items-center gap-x-1 sm:gap-x-2">
        <ScoreIcon source={source} className="size-4 sm:size-6" />
        {score === null ? (
          <span className="text-lg leading-8 text-muted sm:text-2xl">N/A</span>
        ) : (
          <span
            className={`text-lg leading-8 font-semibold tabular-nums sm:text-2xl ${isBest ? "text-best-ink" : ""}`}
          >
            {score.toFixed(decimals)}
            <span className="ml-px text-[.625rem] max-[359px]:hidden sm:ml-0.5 sm:text-sm font-normal text-muted">
              {suffix}
            </span>
          </span>
        )}
        {isBest && (
          <span className="ml-auto">
            <BestBadge />
          </span>
        )}
      </dd>
    </div>
  );
}
