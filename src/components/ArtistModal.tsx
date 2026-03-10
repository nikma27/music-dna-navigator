import { useCallback, useMemo, useState } from 'react';
import type { Artist, ArtistDetail, Track } from '../types';
import { MOCK_ARTIST_DETAILS } from '../data/mockArtists';
import './ArtistModal.css';

export interface ArtistModalProps {
  artist: Artist;
  onClose: () => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function ArtistModal({ artist, onClose }: ArtistModalProps) {
  const detail = useMemo((): ArtistDetail => {
    const fallback: ArtistDetail = {
      ...artist,
      country: 'Unknown',
      aliases: [],
      microgenres: artist.genres ?? [],
      labels: [],
      tracks: [
        { id: '1', title: 'Track 1', duration: '3:00', isPlaying: false },
        { id: '2', title: 'Track 2', duration: '4:00', isPlaying: false },
        { id: '3', title: 'Track 3', duration: '3:30', isPlaying: false },
        { id: '4', title: 'Track 4', duration: '5:00', isPlaying: false },
        { id: '5', title: 'Track 5', duration: '2:45', isPlaying: false },
      ],
    };
    return MOCK_ARTIST_DETAILS[artist.id] ?? fallback;
  }, [artist]);

  const [tracks, setTracks] = useState<Track[]>(() => detail.tracks ?? []);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const handlePlayPause = useCallback((trackId: string) => {
    setTracks((prev) =>
      prev.map((t) => ({
        ...t,
        isPlaying: t.id === trackId ? !t.isPlaying : false,
      }))
    );
  }, []);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  const topTracks = tracks.slice(0, 5);
  const initials = getInitials(detail.name);

  return (
    <div
      className="artist-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artist-modal-title"
      onClick={handleBackdropClick}
    >
      <div className="artist-modal-sheet">
        <button
          type="button"
          className="artist-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        <div className="artist-modal-header">
          <div className="artist-modal-avatar" aria-hidden="true">
            {detail.imageUrl ? (
              <img src={detail.imageUrl} alt="" />
            ) : (
              <span className="artist-modal-initials">{initials}</span>
            )}
          </div>
          <h2 id="artist-modal-title" className="artist-modal-name">
            {detail.name}
          </h2>
          {detail.genres?.length ? (
            <p className="artist-modal-genre">{detail.genres.join(', ')}</p>
          ) : null}
          {detail.country ? (
            <p className="artist-modal-country">{detail.country}</p>
          ) : null}
          <div className="artist-modal-actions-row">
            {detail.soundCloudUrl && (
              <a
                href={detail.soundCloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="artist-modal-btn artist-modal-btn-soundcloud"
              >
                SoundCloud
              </a>
            )}
            <button type="button" className="artist-modal-btn artist-modal-btn-download">
              Download
            </button>
            <button
              type="button"
              className={`artist-modal-btn artist-modal-btn-favorite ${isFavorite ? 'active' : ''}`}
              onClick={() => setIsFavorite((v) => !v)}
              aria-pressed={isFavorite}
            >
              Favorite
            </button>
            <button
              type="button"
              className={`artist-modal-btn artist-modal-btn-hide ${isHidden ? 'active' : ''}`}
              onClick={() => setIsHidden((v) => !v)}
              aria-pressed={isHidden}
            >
              Hide
            </button>
          </div>
        </div>

        {(detail.aliases?.length ?? 0) > 0 && (
          <section className="artist-modal-section">
            <h3 className="artist-modal-section-title">Aliases</h3>
            <p className="artist-modal-tags">{detail.aliases!.join(', ')}</p>
          </section>
        )}

        {(detail.microgenres?.length ?? 0) > 0 && (
          <section className="artist-modal-section">
            <h3 className="artist-modal-section-title">Microgenres</h3>
            <div className="artist-modal-tag-list">
              {detail.microgenres!.map((m) => (
                <span key={m} className="artist-modal-tag">
                  {m}
                </span>
              ))}
            </div>
          </section>
        )}

        {(detail.labels?.length ?? 0) > 0 && (
          <section className="artist-modal-section">
            <h3 className="artist-modal-section-title">Labels</h3>
            <p className="artist-modal-tags">{detail.labels!.join(', ')}</p>
          </section>
        )}

        <section className="artist-modal-section">
          <h3 className="artist-modal-section-title">Top Tracks</h3>
          <ul className="artist-modal-tracks">
            {topTracks.map((track) => (
              <li key={track.id} className="artist-modal-track">
                <button
                  type="button"
                  className="artist-modal-track-play"
                  onClick={() => handlePlayPause(track.id)}
                  aria-label={track.isPlaying ? 'Pause' : 'Play'}
                  aria-pressed={track.isPlaying}
                >
                  {track.isPlaying ? '⏸' : '▶'}
                </button>
                <span className="artist-modal-track-title">{track.title}</span>
                {track.duration && (
                  <span className="artist-modal-track-duration">{track.duration}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
