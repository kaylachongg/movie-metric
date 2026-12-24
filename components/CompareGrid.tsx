import { findBestScores } from "@/lib/scores";
import type { SearchResult, Slot } from "@/lib/types";
import { EmptySlot } from "./EmptySlot";
import { MovieCard } from "./MovieCard";
import { SuggestedSlot } from "./SuggestedSlot";

type Props = {
  slots: Slot[];
  target: number | null;
  suggestion: SearchResult | null;
  onAdd: (index: number) => void;
  onAddSuggestion: () => void;
  onRemove: (index: number) => void;
};

export const slotId = (index: number) => `slot-${index}`;

export function CompareGrid({
  slots,
  target,
  suggestion,
  onAdd,
  onAddSuggestion,
  onRemove,
}: Props) {
  const best = findBestScores(
    slots.flatMap((slot) => (slot?.movie ? [slot.movie] : [])),
  );

  // Phones show three movies, then two centred below. From the sm breakpoint they share
  // one row, which scrolls sideways until lg so the columns stay readable.
  return (
    <ul className="grid grid-cols-6 gap-x-1 px-2 py-1 min-[380px]:gap-x-1.5 min-[380px]:px-3 sm:snap-x sm:scroll-px-5 sm:auto-cols-[minmax(12rem,1fr)] sm:grid-flow-col sm:grid-cols-none sm:grid-rows-[auto_auto_auto] sm:gap-x-4 sm:overflow-x-auto sm:px-5 lg:auto-cols-fr lg:gap-x-6 lg:px-8">
      {slots.map((slot, index) => (
        <li
          key={slot?.preview.id ?? `empty-${index}`}
          id={slotId(index)}
          className="row-span-3 grid min-w-0 snap-start grid-rows-subgrid max-sm:col-span-2 max-sm:nth-4:col-start-2 max-sm:nth-[n+4]:mt-5"
        >
          {slot ? (
            <MovieCard
              pick={slot}
              best={best}
              onRemove={() => onRemove(index)}
            />
          ) : suggestion && index === slots.indexOf(null) ? (
            <SuggestedSlot movie={suggestion} onAdd={onAddSuggestion} />
          ) : (
            <EmptySlot isTarget={index === target} onAdd={() => onAdd(index)} />
          )}
        </li>
      ))}
    </ul>
  );
}
