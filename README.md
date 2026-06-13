# App Graph Builder

A responsive, interactive service graph visualization tool built as a take-home task. Visualize, manage, and connect microservices and databases in a drag-and-drop ReactFlow canvas.

> **Note:** Authentication is UI-only — no real backend. The login screen is purely for demonstration.

---

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

> The MSW (Mock Service Worker) service worker is served from `public/mockServiceWorker.js` and activates automatically. All API calls are intercepted in-browser — no backend required.

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Start Vite dev server with HMR |
| `build` | `tsc -b && vite build` | Type-check then bundle for production |
| `preview` | `vite preview` | Serve the production build locally |
| `lint` | `eslint .` | Lint all `.ts` / `.tsx` files |
| `typecheck` | `tsc -b --noEmit` | Run TypeScript compiler without emitting |

---

## Requirement Checklist

### Layout
- [x] Top bar — brand logo, app name breadcrumb, action buttons
- [x] Left rail — icon-style nav (Apps, Git, Packages, Code, Settings, Team)
- [x] Right panel — app selector list + node inspector stacked vertically
- [x] Dotted canvas — ReactFlow `BackgroundVariant.Dots`
- [x] Responsive — right panel becomes a Sheet (slide-over drawer) on mobile, controlled by Zustand `isMobilePanelOpen`

### ReactFlow
- [x] 3+ nodes per app (4 for supertokens-golang, 3 for others)
- [x] Drag nodes
- [x] Click to select a node
- [x] Delete / Backspace key deletes selected node + its edges
- [x] Zoom + pan (ReactFlow defaults)
- [x] Fit View button in top bar (also bound to `Ctrl+F`)
- [x] Fit view on initial graph load

### Node Inspector (right panel)
- [x] Status pill/badge — Healthy / Degraded / Down with icon + color
- [x] Two tabs — **Config** and **Runtime** (active tab synced to Zustand)
- [x] Synced slider + numeric input — both bound to `sliderValue`; changing one updates the other
- [x] Editable node name
- [x] Description textarea

### TanStack Query
- [x] `GET /api/apps` — app list with 5-min stale time
- [x] `GET /api/apps/:appId/graph` — graph data with 2-min stale time, refetches on app change
- [x] Loading state — skeleton loaders in app list, spinner in canvas
- [x] Error state — alert icon + Retry button in canvas; inline error + Retry in app list
- [x] Caching — stale time prevents redundant refetches on revisit

### Zustand
- [x] `selectedAppId`
- [x] `selectedNodeId`
- [x] `isMobilePanelOpen`
- [x] `activeInspectorTab`
- [x] State persisted to `localStorage` via `zustand/middleware` `persist` (auth, user, theme, selectedAppId, activeRailTab)

### TypeScript + Linting
- [x] `tsconfig.app.json` — `"strict": true`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- [x] ESLint flat config — `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

### Bonus
- [x] **Add Node button** — "+ Service" and "+ Database" buttons; new node auto-connects to the selected or first node
- [x] **Node types with different styling** — `service` nodes show blue/CPU icon; `database` nodes show purple/DB icon; MiniMap uses matching colors
- [x] **Persist inspector edits to node data** — all edits flow through `onUpdate` → `updateNodeData` → `setNodes`; graph auto-saved to `localStorage` per app
- [x] **Keyboard shortcuts** — `Delete`/`Backspace` deletes selected node, `Ctrl+F` fits view

---

## Key Decisions

**MSW over `setTimeout` mocks**
MSW intercepts at the network layer, making the mock transparent to the data-fetching layer. This means React Query, loading states, and error handling work exactly as they would against a real API.

**`ReactFlowProvider` in `App.tsx`, `useReactFlow()` inside an inner component**
`useReactFlow()` requires a provider ancestor. Since `AppLayout` renders `<ReactFlow>` itself, the provider must wrap it from outside. `App.tsx` owns the `<ReactFlowProvider>` and `AppLayoutInner` (a non-exported inner component) calls `useReactFlow()` safely from within that context.

**Zustand `persist` middleware for auth + theme**
Zustand state is in-memory by default — reloading the page would reset `isAuthenticated` back to `false` and force re-login every time. Persisting a minimal subset (`isAuthenticated`, `user`, `theme`, `selectedAppId`, `activeRailTab`) to `localStorage` via the `persist` middleware solves this without over-storing derived or transient state.

**Graph edits persisted per-app to `localStorage`**
Node positions and data changes from the inspector are saved to `localStorage` under `graph-{appId}` after every change. On load, localStorage takes precedence over the API response, so edits survive page refreshes. This acts as a lightweight "local draft" layer.

**Cost field: commit on blur, not on keypress**
The cost badge on the canvas node updates reactively. Updating it on every keypress would cause flickering while typing. A local `costDraft` state captures keystrokes and commits via `onUpdate` only when the input loses focus, keeping the canvas stable.

**Role-based read-only mode**
Users with the `Viewer` role get `nodesDraggable={false}`, `nodesConnectable={false}`, and all edit controls hidden. This is derived from `user.role` in the Zustand store — no extra state needed.

**`activeRailTab` in Zustand (not local state)**
The active left-rail tab affects whether the canvas or a placeholder renders. Putting it in Zustand allows the `TopBar`'s "Fit View" callback to gracefully no-op when the canvas isn't mounted, and makes it persist across reloads.

---

## Project Structure

```
src/
├── components/
│   ├── app-selector/     AppSelector — search, list, add new app
│   ├── auth/             LoginScreen — mock auth UI
│   ├── canvas/           ServiceNode — custom ReactFlow node
│   ├── inspector/        NodeInspector, ConfigTab, RuntimeTab
│   ├── layout/           AppLayout, TopBar, LeftRail, RightPanel,
│   │                     ProfileSettingsModal
│   └── ui/               shadcn/ui primitives (Button, Badge, Input, …)
├── hooks/
│   ├── use-apps.ts       TanStack Query — GET /api/apps
│   └── use-graph.ts      TanStack Query — GET /api/apps/:appId/graph
├── mocks/
│   ├── browser.ts        MSW worker setup
│   ├── handlers.ts       GET /api/apps, POST /api/apps, GET graph
│   └── data.ts           In-memory mock data (5 apps, 3 graphs)
├── store/
│   └── app-store.ts      Zustand store with persist middleware
├── types/
│   └── index.ts          Shared TypeScript types
├── App.tsx               Root — QueryClientProvider + ReactFlowProvider + auth gate
├── main.tsx              Entry — MSW init + theme rehydration before render
└── index.css             Design system — CSS variables, component styles
```

---

## Known Limitations

- **Mock data resets on hard reload.** The MSW handlers store new apps in a module-level array. A full page reload re-imports the module and resets it to the original 5 apps. Apps added during a session will not survive a reload (though their graphs would remain in `localStorage` if accessed again).

- **`navigator.clipboard` unavailable on plain HTTP.** The share button's copy-to-clipboard uses the Clipboard API, which requires HTTPS or a flagged localhost context. A `document.execCommand('copy')` fallback is in place; if that also fails, the URL is displayed in a selectable input field in the share popover.

- **No real backend or auth.** Login accepts any credentials. There is no token, session, or real user management. The `isAuthenticated` flag is purely local state persisted to `localStorage`.

- **Graph persistence is client-only.** Node edits, positions, and new nodes are saved to `localStorage` under `graph-{appId}`. They are not sent back to any API and will not sync across devices or browser sessions.

- **MSW requires service worker scope.** If the app is served from a sub-path (e.g. `/app/`), the `mockServiceWorker.js` scope in `public/` may not intercept requests correctly without additional Vite base config.

---

## Tech Stack

| Layer | Library | Version |
|-------|---------|---------|
| Framework | React | 19 |
| Build tool | Vite | 8 |
| Graph engine | @xyflow/react | 12 |
| State | Zustand | 5 |
| Server state | @tanstack/react-query | 5 |
| UI primitives | Radix UI + shadcn/ui patterns | — |
| Icons | Lucide React | 1 |
| Mock API | MSW | 2 |
| Styling | Tailwind CSS 4 + CSS variables | 4 |
| TypeScript | typescript | 6 |

---

## Deployment

Static SPA — deploy the `dist/` folder after `npm run build`:

- **Vercel**: connect repo, framework preset = Vite, build command = `npm run build`, output dir = `dist`
- **Netlify**: build command = `npm run build`, publish dir = `dist`
- **Cloudflare Pages**: build command = `npm run build`, output dir = `dist`

> For deployed builds, note that MSW's service worker runs in the browser — no server-side changes needed.
"# App-Graph-Builder" 
