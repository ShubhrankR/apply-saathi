# Apply Saathi

A local React dashboard for your job search. It reads your [career-ops](https://github.com/career-ops-hq/career-ops) files and never changes them.

## Run it

Needs Node 22.18 or later.

```bash
npm install
npm run dev
```

Open http://localhost:5173. You'll see made-up sample data.

To see your own data, copy `.env.example` to `.env`, set `CAREER_OPS_DIR` to the full path of your career-ops folder, and restart. Your data stays on your computer, and `.env` is gitignored.

## Checks

```bash
npm test
npm run lint
npm run build
```
