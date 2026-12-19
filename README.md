# RepoInfo

RepoInfo is an AI-powered repository analysis and chat platform. It lets users connect a code repository, get an automated breakdown of its structure and health, and converse with an AI assistant that has context on the codebase to answer questions, summarize modules, and surface insights.

The analytics dashboard uses backend usage rollups to chart repository analyses and chat messages, with selectable 7-, 30-, and 90-day periods.

## Tech Stack

- [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) — dev server and build tooling
- [TailwindCSS](https://tailwindcss.com/) — utility-first styling
- [React Router v7](https://reactrouter.com/) — client-side routing
- [Redux Toolkit](https://redux-toolkit.js.org/) + [Redux Persist](https://github.com/rt2zz/redux-persist) — global state management and persistence
- [TanStack Query](https://tanstack.com/query) — server state, caching, and data fetching
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) — form state and schema validation
- [Axios](https://axios-http.com/) — HTTP client
- [Framer Motion](https://www.framer.com/motion/) — animation
- [react-hot-toast](https://react-hot-toast.com/) — toast notifications
- [react-markdown](https://github.com/remarkjs/react-markdown) — markdown rendering (chat responses, docs)

## Folder Structure

```
src/
├── api/             # Axios client instance, endpoint definitions, TanStack Query client config
├── app/             # Root App component
├── components/
│   ├── ui/          # Generic, reusable UI primitives (Button, Input, Dialog, Table, ...)
│   ├── common/      # Shared building blocks (EmptyState, ErrorBoundary, PageHeader)
│   ├── forms/       # Form-specific inputs and composites (FormField, OtpInput, PasswordInput)
│   ├── chat/        # AI chat UI (ChatPanel, ChatBubble, MarkdownViewer, ConversationSidebar, ...)
│   ├── repository/  # Repository analysis views (WorkspaceHeader, ArchitectureView, SecurityReportView, ...)
│   ├── dashboard/   # Dashboard widgets (RecentRepositoriesSection, DashboardStatsRow, ...)
│   ├── layout/      # Structural layout pieces (Navbar, Sidebar, Logo)
│   ├── navigation/  # Navigation widgets (CommandPalette, NotificationBell, UserMenu)
│   ├── loading/     # Loading/skeleton states (Spinner, PageLoader, FullPageLoader)
│   └── feedback/    # User feedback UI (ConfirmDialog, toast helpers)
├── pages/           # Route-level views, composed from components/ (auth/ and workspace/ subfolders)
├── hooks/           # Reusable hooks, including hooks/queries for TanStack Query hooks
├── layouts/         # Page-level layout shells (AuthLayout, MainLayout, WorkspaceLayout)
├── services/        # API service modules per domain (auth, billing, chat, repository, ...) plus a mock/ subfolder for local mock data
├── store/           # Redux store setup and slices/ for feature reducers
├── routes/          # Route definitions and route guards (AppRoutes, ProtectedRoute, GuestRoute)
├── contexts/        # React context providers (CommandPalette, Workspace)
├── providers/       # App-wide provider composition (Redux, Query, Theme, Toaster)
├── utils/           # General-purpose utility functions (debounce, storage, validation)
├── constants/       # App-wide config, env accessors, and route constants
├── lib/             # Small standalone utilities (classnames helper, formatting, id generation)
├── types/           # Shared TypeScript type definitions
├── styles/          # Global CSS entrypoint
└── test/            # Vitest setup (jest-dom matchers)
```

> Note: this project has no `src/features` directory — feature-level state and data-fetching live in `store/slices` and `hooks/queries` instead.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server runs at `http://localhost:5173` by default (see `vite.config.ts`).

To develop against local mock data instead of a live backend, set `VITE_ENABLE_MOCKS=true` in your `.env` (already the default in `.env.development`).

## Available Scripts

| Script                 | Description                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Start the Vite dev server with HMR                               |
| `npm run build`        | Type-check (`tsc -b`) and build the production bundle to `dist/` |
| `npm run preview`      | Serve the built `dist/` locally on `0.0.0.0:5173`                |
| `npm run lint`         | Run ESLint with zero warnings tolerated                          |
| `npm run lint:fix`     | Run ESLint and auto-fix issues                                   |
| `npm run format`       | Format the codebase with Prettier                                |
| `npm run format:check` | Check formatting without writing changes                         |
| `npm run typecheck`    | Run the TypeScript compiler in no-emit mode                      |
| `npm run test`         | Run the test suite once with Vitest                              |
| `npm run test:watch`   | Run tests in watch mode                                          |
| `npm run docker:build` | Build the production Docker image                                |
| `npm run docker:dev`   | Start the development container (hot-reload) via Compose         |
| `npm run docker:prod`  | Start the production container via Compose (detached)            |

## Environment Variables

Documented from `.env.example`:

| Variable                      | Description                                               | Example                        |
| ----------------------------- | --------------------------------------------------------- | ------------------------------ |
| `VITE_APP_NAME`               | Display name of the application                           | `RepoInfo`                     |
| `VITE_APP_URL`                | Public URL the frontend is served from                    | `http://localhost:5173`        |
| `VITE_API_BASE_URL`           | Base URL for backend API requests                         | `http://localhost:4000/api/v1` |
| `VITE_API_TIMEOUT`            | Axios request timeout in milliseconds                     | `30000`                        |
| `VITE_ENABLE_MOCKS`           | Toggle local mock service layer instead of live API calls | `true`                         |
| `VITE_GITHUB_OAUTH_CLIENT_ID` | OAuth client ID for "Sign in with GitHub"                 | `your_github_oauth_client_id`  |
| `VITE_GOOGLE_OAUTH_CLIENT_ID` | OAuth client ID for "Sign in with Google"                 | `your_google_oauth_client_id`  |
| `VITE_SENTRY_DSN`             | Sentry DSN for error reporting (blank disables Sentry)    | _(empty)_                      |
| `VITE_POSTHOG_KEY`            | PostHog project API key for analytics (blank disables it) | _(empty)_                      |
| `VITE_MAX_UPLOAD_SIZE_MB`     | Maximum allowed upload size, in megabytes                 | `25`                           |

Copy `.env.example` to `.env` (or use the provided `.env.development` / `.env.production`) and adjust values as needed.

## Docker

### Production

Builds the app with `Dockerfile` (multi-stage: Node builder → nginx runner) and serves the static bundle via the included `nginx.conf` (gzip, long-lived asset caching, SPA fallback for React Router, and security headers).

```bash
docker compose up --build -d
```

The app will be available at `http://localhost:5173` (mapped to nginx port 80 inside the container).

### Development

Runs the Vite dev server inside a container with hot-reload, using `Dockerfile.dev` and bind-mounting the project into `/app` (with an anonymous volume for `/app/node_modules` so container-installed dependencies aren't overwritten by the host mount).

```bash
docker compose -f docker-compose.dev.yml up --build
```

The dev server will be available at `http://localhost:5173`.

## Deployment

The production build is a static SPA. To deploy it:

- **Static hosting behind nginx** — build with `npm run build`, serve the resulting `dist/` directory behind the provided `nginx.conf` (or an equivalent config that includes the SPA `try_files` fallback so client-side routes resolve correctly).
- **Docker image** — build and run the image defined in `Dockerfile`, which bundles the app with nginx and the same `nginx.conf`.
- **CI/CD** — `.github/workflows/ci.yml` runs lint, typecheck, and test jobs, then builds the app and validates that the Docker image builds successfully on every push to `main`. The Docker job does not push to a registry (no credentials are configured); wire up `docker/login-action` and registry secrets to enable pushing.

## Contributing

This project uses [Husky](https://typicode.github.io/husky/) and [lint-staged](https://github.com/okonet/lint-staged) to automatically lint and format staged files on commit. The pre-commit hook runs `npx lint-staged`, which applies the `lint-staged` configuration in `package.json` (ESLint + Prettier for `.ts`/`.tsx`, Prettier for `.css`/`.md`/`.json`). Make sure `npm install` has been run at least once so hooks are installed via the `prepare` script.
