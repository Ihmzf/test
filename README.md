# Lithio playground

A disposable Next.js app for testing Lithio branches, changes, pull requests, CI, and merges.
No environment variables or external services are required.

## Run locally

Use Node.js 24 (`nvm use`), then:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Edit `app/page.tsx` for a quick change.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

GitHub Actions runs these checks on pull requests and pushes to `main`.
Create a branch in Lithio, make a change, open a pull request, wait for CI, and merge it.
