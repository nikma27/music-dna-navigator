export function GraphPlaceholder() {
  return (
    <div
      className="h-full w-full flex items-center justify-center
        bg-[var(--color-glass)]/30 backdrop-blur-sm
        border border-[var(--color-surface-border)] rounded-2xl
        border-dashed m-2"
    >
      <p className="text-sm text-zinc-500">Граф</p>
    </div>
  );
}
