interface SegmentOption<T> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      className="flex rounded-lg p-0.5 bg-[var(--color-glass)] border border-[var(--color-glass-border)]"
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors
            ${
              value === opt.value
                ? 'bg-violet-500/30 text-violet-200 border border-violet-400/30 shadow-[0_0_12px_rgba(139,92,246,0.2)]'
                : 'text-zinc-400 hover:text-zinc-300'
            }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
