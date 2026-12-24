import type { ReactNode } from "react";
import type { SearchResult, Slot } from "@/lib/types";
import { EmptySlot } from "./EmptySlot";
import { Poster } from "./Poster";
import { RemoveButton } from "./RemoveButton";
import { SuggestedSlot } from "./SuggestedSlot";

type Props = {
  /** The search bar. */
  children: ReactNode;
  slots: Slot[];
  target: number | null;
  suggestion: SearchResult | null;
  error: string | null;
  onAdd: (index: number) => void;
  onAddSuggestion: () => void;
  onRemove: (index: number) => void;
  onCompare: () => void;
};

/** It takes two movies to compare. */
const MIN_SLOTS = 2;

export const LINE_UP_ID = "line-up";

/** Where posters collect on the landing page before the scores are shown. */
export function LineUp({
  children,
  slots,
  target,
  suggestion,
  error,
  onAdd,
  onAddSuggestion,
  onRemove,
  onCompare,
}: Props) {
  const count = slots.filter((slot) => slot !== null).length;
  const firstEmpty = slots.indexOf(null);
  // Starts with two slots. Another appears once those on show are filled.
  const lastFilled = slots.findLastIndex((slot) => slot !== null);
  const shown = Math.max(MIN_SLOTS, lastFilled + 1, firstEmpty + 1);

  return (
    <section
      id={LINE_UP_ID}
      className="mx-auto flex max-w-3xl scroll-mt-4 flex-col px-5 pt-8 text-center sm:scroll-mt-6 sm:pt-20"
    >
      <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
        Build your own comparison
      </h2>
      <p className="mt-2 text-muted" role="status">
        {count === 0 && "Start with two movies. You can add up to 5."}
        {count === 1 && "Add at least one more movie to compare."}
        {count > 1 &&
          (firstEmpty === -1
            ? "Your line-up is full. Ready when you are."
            : "Ready to compare, or keep adding up to 5.")}
      </p>
      <p role="alert" className="mt-2 empty:hidden">
        {error}
      </p>
      {children}
      <ul className="mt-5 flex flex-wrap justify-center gap-x-3 gap-y-5 max-sm:order-1 sm:mt-7 sm:gap-x-5">
        {slots.slice(0, shown).map((slot, index) => (
          <li
            key={slot?.preview.id ?? `empty-${index}`}
            className="w-[calc((100%-1.5rem)/3)] transition duration-300 sm:w-[calc((100%-5rem)/5)] motion-safe:starting:scale-90 motion-safe:starting:opacity-0"
          >
            {slot ? (
              <>
                <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface">
                  <Poster
                    src={slot.preview.poster}
                    title={slot.preview.title}
                    sizes="140px"
                  />
                  <RemoveButton
                    title={slot.preview.title}
                    onRemove={() => onRemove(index)}
                  />
                </div>
                <p className="mt-3 text-left text-sm leading-snug text-pretty wrap-break-word">
                  {slot.preview.title}{" "}
                  <span className="text-muted">({slot.preview.year})</span>
                </p>
              </>
            ) : suggestion && index === firstEmpty ? (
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
      {count > 1 && (
        <button
          type="button"
          onClick={onCompare}
          // Above the slots on a phone, where they fill the rest of the screen.
          className="mt-4 h-12 cursor-pointer self-center rounded-full bg-ink px-8 font-semibold text-page hover:opacity-85 sm:mt-8"
        >
          Compare {count} movies
        </button>
      )}
    </section>
  );
}
