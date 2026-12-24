type Props = { title: string; onRemove: () => void };

/** Sits in the corner of a poster, whose box must be positioned. */
export function RemoveButton({ title, onRemove }: Props) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remove ${title}`}
      className="absolute top-2 right-2 grid size-10 cursor-pointer place-items-center rounded-full bg-page/85 text-ink hover:bg-page"
    >
      <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
        <path
          d="M3.5 3.5l9 9m0-9l-9 9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
