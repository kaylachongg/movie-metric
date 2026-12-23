type Props = {
  label: string;
  score: number | null;
  suffix: string;
  decimals: number;
  isBest: boolean;
};

export function ScoreRow({ label, score, suffix, decimals, isBest }: Props) {
  return (
    <div className="border-t border-line py-2">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="flex items-center justify-between gap-2">
        {score === null ? (
          <span className="text-2xl leading-8 text-muted">N/A</span>
        ) : (
          <span
            className={`text-2xl leading-8 font-semibold tabular-nums ${isBest ? "text-best" : ""}`}
          >
            {score.toFixed(decimals)}
            <span className="ml-0.5 text-sm font-normal text-muted">
              {suffix}
            </span>
          </span>
        )}
        {isBest && (
          <span className="rounded-full bg-best px-2 py-0.5 text-xs font-semibold text-page">
            Best
          </span>
        )}
      </dd>
    </div>
  );
}
