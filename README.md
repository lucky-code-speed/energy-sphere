# EnergySphere

Oil and Gas Digital Experience Platform - a Next.js proof of concept.

> All operational and asset data in this project is simulated. Not an official product.

## Tech stack
Next.js (App Router), React, TypeScript, Tailwind CSS.

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Scripts
- `npm run dev` - development server
- `npm run build` - production build
- `npm run lint` - lint checks

## Release 1 features
- Home page with value-chain overview
- Industry Explorer (upstream / midstream / downstream) with challenges
- Digital Solutions with segment filter and detail pages
- Asset Explorer with search, filters, empty state and detail pages

## Architecture
- `src/app` - routes and layouts
- `src/components` - shared layout and UI
- `src/features` - feature-specific components and logic
- `src/data` - typed synthetic datasets
- `src/types` - domain models (portable to Angular)

## Roadmap
Release 2: dashboard, knowledge center, simulated status updates.
Release 3: APIs, database, authentication.
