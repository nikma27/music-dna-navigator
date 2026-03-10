# Music DNA Navigator — Implementation Roadmap

A step-by-step plan for building the Telegram Mini App with graph-based music discovery.

---

## Step 1: Project Setup & Scaffolding
- Initialize Vite + React + TypeScript project
- Configure Tailwind CSS with dark mode defaults
- Set up strict TypeScript (`strict: true`)
- Add base folder structure: `src/components`, `src/hooks`, `src/services`, `src/types`, `src/utils`
- Configure Vercel deployment (vercel.json)
- Add `.cursorrules` or project context file with tech stack and rules

**Deliverables:** Running dev server, Tailwind working, empty component scaffold

---

## Step 2: Telegram Web App Integration
- Add `@telegram-apps/sdk-web` or `@twa-dev/sdk`
- Create `src/utils/telegram.ts` — init, theme sync, viewport expansion
- Sync app theme with Telegram (dark/light from `window.Telegram.WebApp`)
- Handle main/side button visibility
- Add mock detection (run outside Telegram → fallback to standalone mode)

**Deliverables:** App detects Telegram context, respects system theme, works in browser for dev

---

## Step 3: Mock Data Layer & Types
- Define `Artist`, `SimilarityEdge`, `GraphData` in `src/types/`
- Add mood, rhythm, country, microgenre enums for DNA filters
- Create `src/data/mockArtists.ts` — 5–10 sample artists with relationships
- Create `src/services/artistService.ts` — `searchArtist()`, `getSimilarArtists()` (mock first)
- Export typed graph payload: `{ nodes, links }` for react-force-graph

**Deliverables:** Typed mock data, service API ready for future backend swap

---

## Step 4: Graph Canvas Component
- Install `react-force-graph` (2D)
- Create `GraphCanvas` — accepts `graphData`, renders force-directed graph
- Center node logic: selected artist as center, 5–10 similar as surrounding nodes
- Mobile-first responsive container (full viewport minus header/filters)
- Basic node styling (size, color) — dark background, glass-like nodes

**Deliverables:** Interactive graph with mock data, center + similar layout

---

## Step 5: Search Bar & Center Node Selection
- Search input with debounce (300ms)
- On search: call `artistService.searchArtist()` → pick first match as center
- Update graph with new center + similar artists
- Loading state during “search”
- Empty state when no results
- Keyboard-friendly (Enter to search)

**Deliverables:** User can search and see graph update with new center artist

---

## Step 6: Artist Modal / Bottom Sheet
- Tap on node → open artist details
- Mobile: bottom sheet (slide-up panel)
- Desktop: modal or side panel (optional)
- Content: artist name, image, short bio, genres, similar count
- Close: tap outside or X button
- Use Telegram-safe styling (dark glassmorphism)

**Deliverables:** Node tap opens artist details in bottom sheet

---

## Step 7: DNA Filter Panel
- Filter UI: mood, rhythm, country, microgenre
- Multi-select dropdowns or chips
- `applyFilters(filters)` → filter `links` / recalculate similarity for mock
- Apply to graph: re-layout or filter visible nodes/edges
- Persist filters in URL or local state (optional)
- Collapsible on mobile to save space

**Deliverables:** Filters affect which artists/connections are shown

---

## Step 8: Backend API (Node.js + Express)
- Express server with `/api/artists/search` and `/api/artists/:id/similar`
- Integrate real music API (e.g. Last.fm, MusicBrainz, Spotify) or custom DB
- Replace mock calls in `artistService.ts` with `fetch()` to backend
- CORS for Vercel frontend
- Environment variables for API keys

**Deliverables:** Real artist search and similar-artist data from backend

---

## Step 9: Graph UX Polish
- Node hover states and tap feedback
- Edge fade/opacity based on similarity strength
- Smooth transitions when center changes
- Loading skeleton for graph
- Error state (network failure, no results)

**Deliverables:** Polished, responsive graph experience

---

## Step 10: Deployment & Telegram Bot
- Deploy frontend to Vercel
- Deploy backend (Vercel serverless or Railway/Render)
- Create Telegram Bot via @BotFather
- Add Mini App menu button to bot
- Set Web App URL to Vercel preview/production URL
- Test on real Telegram client (iOS/Android)

**Deliverables:** Live Mini App accessible from Telegram bot

---

## Final QA
- [ ] Dark mode looks correct in Telegram
- [ ] Graph loads and centers on search
- [ ] Node tap opens artist modal/bottom sheet
- [ ] Filters (mood, rhythm, country, microgenre) affect results
- [ ] Works on mobile viewport (375px+)
- [ ] No console errors in production build
- [ ] API keys in env vars, not in code
- [ ] Lighthouse accessibility baseline (optional)

---

*Tech stack: React + Vite + TypeScript | Tailwind CSS | react-force-graph | Telegram Web Apps SDK | Node.js + Express | Vercel*
