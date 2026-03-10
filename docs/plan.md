# Music DNA Navigator — Implementation Roadmap

## Overview

Build a Telegram Mini App called "Music DNA Navigator": a dark-mode, minimalistic, graph-based music discovery app. Search artist → center node, 5–10 similar artists around it, node tap opens artist modal, DNA filter panel controls mood, rhythm, country, microgenre.

## Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS + Telegram Web Apps SDK + react-force-graph 2D
- **Backend**: Node.js + Express API proxy/aggregator
- **Deployment**: GitHub + Vercel

---

## Phase 1: Frontend shell

- Initialize React + Vite + TypeScript + Tailwind
- Build a dark-mode full-screen mobile-first shell
- Add top search bar
- Add DNA button
- Add central graph placeholder area
- Add reserved bottom overlay space
- Initialize Telegram WebApp safely if available
- Keep code modular and production-friendly

---

## Phase 2: GraphMap with mock data

- Add react-force-graph 2D
- Create center node + 5 similar nodes
- Add glowing node style and labels
- Add click callback
- Integrate graph into shell
- Keep data mocked
- Prepare selection state for upcoming modal

---

## Phase 3: ArtistModal bottom sheet

- Build reusable bottom sheet / modal
- Show artist name, avatar or initials, genre, country, aliases, microgenre tags, labels
- Add SoundCloud button
- Add top tracks UI
- Add fake play/pause state
- Add download placeholder button
- Add Favorite and Hide actions
- Add backdrop and close control
- Use typed mock detail data

---

## Phase 4: DNAFilterPanel

- Build collapsible panel
- Add valence slider
- Add energy slider
- Add complexity slider
- Add rhythm type segmented control
- Add country input or selector
- Add microgenre input
- Add Apply DNA to graph button
- Keep state local for now

---

## Phase 5: Backend service skeleton

- Create backend with Node.js + Express + TypeScript
- Add:
  - `backend/src/index.ts`
  - `backend/src/routes/artist.ts`
  - `backend/src/services/lastfm.ts`
  - `backend/src/services/soundcloud.ts`
  - `backend/src/services/musicbrainz.ts`
  - `backend/src/services/spotify.ts`
  - `backend/src/services/aggregator.ts`
  - `backend/src/types/artist.ts`
  - `backend/.env.example`
- Create normalized ArtistDNA type
- Add `GET /api/artist/graph?query=ArtistName`
- Show how SoundCloud tag parsing works
- Show how Spotify audio features are merged
- Show how MusicBrainz aliases and relationships are merged
- Use realistic placeholders when secrets are unavailable

---

## Phase 6: Frontend-backend API integration

- Create `src/services/api.ts`
- Connect search to `GET /api/artist/graph?query=ArtistName`
- Replace mock graph data for primary search flow
- Map backend response to frontend graph data and artist detail
- Add loading and error states
- Add Vite proxy for `/api` in dev
- Preserve UI design

---

## Phase 7: Debounce, favorites, blacklist, persistence

- Add debounced search input
- Add localStorage-backed persistence
- Add favorites state
- Add blacklist state
- Remove hidden artists from graph and links
- Ensure persisted hidden artists stay hidden
- Keep logic modular with reusable hooks

---

## Phase 8: Graph navigation and history

- Clicking related artist loads that artist as the new center
- Rebuild graph around clicked artist
- Maintain small in-memory history stack
- Add visible header back control when history exists
- Preserve favorites and blacklist
- Programmatically center and zoom graph on click
- Refit graph after updates

---

## Phase 9: Cache, dedupe, rate limiting, Telegram back button

- Add backend in-memory cache
- Add request deduplication
- Add route-level rate limiting for `/api/artist/graph`
- Add reusable Telegram back button hook
- Show Telegram back button only when history exists
- Clean up listeners correctly

---

## Phase 10: Deploy preparation

- Add clean README
- Add `.gitignore`
- Add `.env.example` files where needed
- Add `vercel.json` only if required
- Ensure build scripts are correct
- Document setup, env variables, repo structure, deployment notes

---

## Phase 11: Final QA

- Review imports, type errors, runtime issues, UI consistency, integration points, persistence logic, Telegram safety, backend structure, env safety, and deployment readiness
- Fix only safe justified issues
- Avoid broad stylistic refactors
