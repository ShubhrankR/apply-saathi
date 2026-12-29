# Apply Saathi

A React dashboard for one person's job search, built on the files career-ops keeps on their laptop. The owner is an Angular developer learning React, so this repo is also a course: **teach while building**.

The earlier browser-extension plan is in `docs/archive/`. Don't follow it.

## Hard rules

- **This repo is public. Never commit real data**: no real applications, companies applied to, names, contact details, salaries or resumes. That includes tests, screenshots, comments and commit messages.
- **Never write to career-ops.** The server only reads its files.
- Real data comes only from `CAREER_OPS_DIR` in `.env`, which is gitignored. When it isn't set, use the fake data in `fixtures/`.
- The server listens on localhost only. Send the browser just the fields a page needs.
- Work on feature branches. **Ask before every commit and every push.**

## The app

Vite + React + TypeScript, with a small Node server.

| Page | Shows |
|---|---|
| Tracker | All applications |
| Today | New jobs from the latest scan |
| Follow-ups | Who to follow up with, and when |
| Job detail | One job and its report |

- `src/`: the React app
- `server/`: read-only JSON API on 127.0.0.1:3001. Vite forwards `/api` to it
- `shared/`: types used by both
- `fixtures/`: fake data in the same format as career-ops

Commands: `npm run dev`, `npm test`, `npm run lint`, `npm run build`.

## Learning path

One step at a time. Don't use a later step's tools early.

1. Tracker table: components, props, JSX, lists **(current)**
2. Filters and sorting: `useState`, controlled inputs, derived state
3. Data loading: `useEffect`, `fetch`, loading and error states, then TanStack Query
4. React Router
5. Context and custom hooks
6. `useMemo` and `React.memo`
7. Vitest and React Testing Library

## How to teach

- Explain each new React concept briefly, and compare it to the Angular equivalent.
- Leave one small exercise per step for the owner to write. Don't write the solution; give hints if asked.
- Review their code before starting the next step.
