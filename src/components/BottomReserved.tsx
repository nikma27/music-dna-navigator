/**
 * Reserved bottom area for future modal/filter overlays.
 * Keeps visual balance and touch-safe spacing.
 */
export function BottomReserved() {
  return (
    <div
      className="shrink-0 h-16 pb-[env(safe-area-inset-bottom)]
        border-t border-[var(--color-surface-border)]"
      aria-hidden
    />
  );
}
