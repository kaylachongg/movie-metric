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
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="flex items-center gap-1.5 sm:gap-2">
        <ScoreIcon source={source} className="size-5 sm:size-6" />
        {score === null ? (
          <span className="text-xl leading-8 text-muted sm:text-2xl">N/A</span>
        ) : (
          <span
            className={`text-xl leading-8 font-semibold tabular-nums sm:text-2xl ${isBest ? "text-best-ink" : ""}`}
          >
            {score.toFixed(decimals)}
            <span className="ml-0.5 text-sm font-normal text-muted">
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
