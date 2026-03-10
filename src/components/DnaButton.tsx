interface DnaButtonProps {
  onClick?: () => void;
  active?: boolean;
}

export function DnaButton({ onClick, active }: DnaButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 w-10 h-10 flex items-center justify-center rounded-xl
        backdrop-blur-xl border
        transition-colors active:scale-95
        ${active
          ? 'bg-violet-500/30 border-violet-400/40 text-violet-200'
          : 'bg-[var(--color-glass)] border-[var(--color-glass-border)] text-zinc-300 hover:text-zinc-100 hover:bg-[var(--color-surface-elevated)]'
        }`}
      aria-label="DNA"
    >
      <DnaIcon />
    </button>
  );
}

function DnaIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 15c6-4 10 4 10-2 0-6-4-10 2-10" />
      <path d="M22 9c-6 4-10-4-10 2 0 6 4 10-2 10" />
      <path d="M12 2v20" />
    </svg>
  );
}
