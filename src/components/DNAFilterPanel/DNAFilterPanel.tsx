import { SliderRow } from './SliderRow';
import { SegmentedControl } from './SegmentedControl';
import { TextField } from './TextField';
import {
  type DNAFilterState,
  type RhythmType,
  RHYTHM_OPTIONS,
} from '@/types/dna';

interface DNAFilterPanelProps {
  open: boolean;
  onClose: () => void;
  state: DNAFilterState;
  onStateChange: (state: DNAFilterState) => void;
  onApply: () => void;
}

export function DNAFilterPanel({
  open,
  onClose,
  state,
  onStateChange,
  onApply,
}: DNAFilterPanelProps) {
  const update = <K extends keyof DNAFilterState>(
    key: K,
    value: DNAFilterState[K]
  ) => {
    onStateChange({ ...state, [key]: value });
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        aria-hidden
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="DNA Filter"
        className="fixed inset-x-0 bottom-0 z-50
          max-h-[85vh] overflow-y-auto
          rounded-t-2xl
          bg-[var(--color-surface-elevated)] backdrop-blur-xl
          border border-[var(--color-glass-border)] border-b-0
          shadow-[0_-4px 24px rgba(0,0,0,0.4)]
          safe-area-pb"
      >
        {/* Handle */}
        <div className="sticky top-0 z-10 flex justify-center pt-3 pb-2 bg-[var(--color-surface-elevated)]">
          <div
            className="w-10 h-1 rounded-full bg-zinc-600"
            aria-hidden
          />
        </div>

        <div className="px-4 pb-6 pt-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-zinc-100">DNA Filter</h2>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg
                text-zinc-400 hover:text-zinc-200 hover:bg-[var(--color-glass)]
                transition-colors"
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <SliderRow
              label="Valence"
              value={state.valence}
              onChange={(v) => update('valence', v)}
            />
            <SliderRow
              label="Energy"
              value={state.energy}
              onChange={(v) => update('energy', v)}
            />
            <SliderRow
              label="Complexity"
              value={state.complexity}
              onChange={(v) => update('complexity', v)}
            />

            <div className="flex flex-col gap-1.5">
              <span className="text-sm text-zinc-400">Rhythm Type</span>
              <SegmentedControl<RhythmType>
                options={RHYTHM_OPTIONS}
                value={state.rhythmType}
                onChange={(v) => update('rhythmType', v)}
              />
            </div>

            <TextField
              label="Country"
              value={state.country}
              onChange={(v) => update('country', v)}
              placeholder="e.g. USA, UK"
            />
            <TextField
              label="Microgenre"
              value={state.microgenre}
              onChange={(v) => update('microgenre', v)}
              placeholder="e.g. chillwave, post-rock"
            />
          </div>

          <button
            type="button"
            onClick={onApply}
            className="w-full mt-6 py-3 rounded-xl
              bg-violet-500/40 border border-violet-400/40
              text-violet-200 font-medium
              hover:bg-violet-500/50 hover:border-violet-400/50
              active:scale-[0.99]
              transition-all shadow-[0_0_16px_rgba(139,92,246,0.2)]"
          >
            Apply DNA to graph
          </button>
        </div>
      </aside>
    </>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
