import { useState } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { DnaButton } from '@/components/DnaButton';
import { DNAFilterPanel } from '@/components/DNAFilterPanel';
import { GraphPlaceholder } from '@/components/GraphPlaceholder';
import { BottomReserved } from '@/components/BottomReserved';
import {
  type DNAFilterState,
  RHYTHM_OPTIONS,
} from '@/types/dna';

const initialDNAState: DNAFilterState = {
  valence: 50,
  energy: 50,
  complexity: 50,
  rhythmType: RHYTHM_OPTIONS[0].value,
  country: '',
  microgenre: '',
};

export default function App() {
  const [dnaPanelOpen, setDnaPanelOpen] = useState(false);
  const [dnaState, setDnaState] = useState<DNAFilterState>(initialDNAState);

  const handleApplyDNA = () => {
    // Local state only for now; graph integration will follow later
    setDnaPanelOpen(false);
  };

  return (
    <main className="h-full w-full flex flex-col bg-[var(--color-surface)]">
      <header className="shrink-0 flex items-center gap-3 px-4 py-3">
        <SearchBar />
        <DnaButton
          onClick={() => setDnaPanelOpen((prev) => !prev)}
          active={dnaPanelOpen}
        />
      </header>

      <section className="flex-1 min-h-0 overflow-hidden">
        <GraphPlaceholder />
      </section>

      <BottomReserved />

      <DNAFilterPanel
        open={dnaPanelOpen}
        onClose={() => setDnaPanelOpen(false)}
        state={dnaState}
        onStateChange={setDnaState}
        onApply={handleApplyDNA}
      />
    </main>
  );
}
