import { SearchBar } from '@/components/SearchBar';
import { DnaButton } from '@/components/DnaButton';
import { GraphPlaceholder } from '@/components/GraphPlaceholder';
import { BottomReserved } from '@/components/BottomReserved';

export default function App() {
  return (
    <main className="h-full w-full flex flex-col bg-[var(--color-surface)]">
      <header className="shrink-0 flex items-center gap-3 px-4 py-3">
        <SearchBar />
        <DnaButton />
      </header>

      <section className="flex-1 min-h-0 overflow-hidden">
        <GraphPlaceholder />
      </section>

      <BottomReserved />
    </main>
  );
}
