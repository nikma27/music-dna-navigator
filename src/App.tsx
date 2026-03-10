import { useCallback, useState } from 'react';
import { GraphMap } from './components/GraphMap';
import { ArtistModal } from './components/ArtistModal';
import type { Artist } from './types';
import './App.css';

function App() {
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  const handleNodeClick = useCallback((artist: Artist) => {
    setSelectedArtist(artist);
  }, []);

  const handleBackgroundClick = useCallback(() => {
    setSelectedArtist(null);
  }, []);

  const handleCloseModal = useCallback(() => {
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
        <ArtistModal artist={selectedArtist} onClose={handleCloseModal} />
      )}
    </main>
  );
}

export default App;
