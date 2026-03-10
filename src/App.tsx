import { useCallback, useState } from 'react';
import { GraphMap } from './components/GraphMap';
import type { Artist } from './types';
import './App.css';

function App() {
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  const handleNodeClick = useCallback((artist: Artist) => {
    setSelectedArtist(artist);
    // ArtistModal will be integrated in Step 3
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelectedArtist(null);
  }, []);

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Music DNA Navigator</h1>
        <p className="subtitle">Explore artist connections</p>
      </header>
      <section className="graph-section">
        <GraphMap onNodeClick={handleNodeClick} onBackgroundClick={handleBackgroundClick} />
      </section>
      {selectedArtist && (
        <aside className="selected-hint" aria-live="polite">
          Selected: {selectedArtist.name}
        </aside>
      )}
    </main>
  );
}

export default App;
