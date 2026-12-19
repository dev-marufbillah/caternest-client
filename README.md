# CaterNest

CaterNest is an in-progress catering service management platform connecting customers with catering partners. **It is not production-ready or deployed.**

## Current scope

The Next.js client includes a responsive home page, package search and detail pages, session-aware navigation, email and Google sign-in forms, booking request and list interfaces, basic role-specific workspaces, and the CaterNest Assistant chat interface. Features depend on the separate CaterNest server.

The server includes MongoDB-backed Better Auth, JWKS JWT verification, catalog and booking endpoints, admin role management, basic aggregations, notifications, reviews, Gemini integration, and a seed script. Some workflows have automated integration tests.

## Important incomplete work

SSLCommerz sandbox integration has mock tests but still needs real gateway credentials and end-to-end verification. Production OAuth and session configuration, full dashboard features, actual image assets, reviews/notifications UI, comprehensive end-to-end testing, and deployment are **not yet complete**. The 3D hero is built from primitives with a static fallback; final visual and performance testing remain. Do not use this project for real payments or submit it as finished.

## Environment variables

- `NEXT_PUBLIC_API_URL`: leave empty to use the same-origin API proxy.
- `API_PROXY_TARGET`: server-side API origin, such as the Render service URL.

## Local setup

Use Node.js 20.9 or later. Install dependencies with `npm install`. Copy `.env.example` to `.env.local`, configure the API URL, and run `npm run dev`. Configure and run the server separately. Run `npm run lint`, `npm run typecheck`, and `npm run build` for checks.

## Main dependencies

Next.js, React, TypeScript, Tailwind CSS, Better Auth, Lucide React. Full dependency versions are in `package.json`.

## Deployment and demo credentials

Live URL and demo credentials have not been created yet. Never commit credentials.
