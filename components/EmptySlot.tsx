type Props = { isTarget: boolean; onAdd: () => void };

export function EmptySlot({ isTarget, onAdd }: Props) {
  return (
    <button
      type="button"
      onClick={onAdd}
      className={`grid aspect-2/3 w-full cursor-pointer place-items-center self-start rounded-xl border-2 border-dashed bg-page/60 font-medium transition-colors hover:border-muted hover:text-ink ${
        isTarget ? "border-muted text-ink" : "border-line text-muted"
      }`}
    >
      + Add
    </button>
  );
}
