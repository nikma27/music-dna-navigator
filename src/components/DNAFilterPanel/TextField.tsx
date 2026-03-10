interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TextField({
  label,
  value,
  onChange,
  placeholder = '',
}: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-zinc-400">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-lg
          bg-[var(--color-glass)] border border-[var(--color-glass-border)]
          text-zinc-200 placeholder:text-zinc-500
          focus:outline-none focus:ring-1 focus:ring-violet-500/50 focus:border-violet-500/30
          transition-colors"
      />
    </div>
  );
}
