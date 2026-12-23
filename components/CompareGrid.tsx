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

  // Below the lg breakpoint the columns keep a readable width and the row
  // scrolls sideways, so movies always stay side by side.
  return (
    <ul className="grid snap-x scroll-px-5 auto-cols-[minmax(8.75rem,1fr)] grid-flow-col grid-rows-[auto_auto_auto] gap-x-4 overflow-x-auto px-5 py-1 sm:auto-cols-[minmax(12rem,1fr)] lg:auto-cols-fr lg:gap-x-6 lg:px-8">
      {slots.map((slot, index) => (
        <li
          key={slot?.preview.id ?? `empty-${index}`}
          id={slotId(index)}
          className="row-span-3 grid min-w-0 snap-start grid-rows-subgrid"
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
            <EmptySlot
              isTarget={index === target}
              onAdd={() => onAdd(index)}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
