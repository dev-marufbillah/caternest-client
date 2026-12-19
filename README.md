# CaterNest

CaterNest is an in-progress catering service management platform connecting customers with catering partners. The current preview is deployed at https://caternest-client.vercel.app; it is not ready for real payments.

## Current scope

The Next.js client provides a responsive homepage with licensed cooking footage, occasion journeys, accessible navigation, package search and filtering, booking requests, role-specific dashboards, customer reports, manual admin review flags, reviews, notifications and CaterNest Assistant. The separate API is deployed at https://caternest-server.vercel.app (health: `/health`).

## Important limitations

SSLCommerz checkout is sandbox-only and has passed mocked integration tests, not a real gateway transaction. A public callback URL and sandbox credentials are required; uncertain checkout attempts remain locked for manual reconciliation. Google sign-in reaches the Google account screen on the live site; complete interactive Google login and local OAuth callback verification are outstanding. Listings and imagery are illustrative, and availability requires confirmation. A Gemini response can still be incorrect: verify prices and details against the live catalog. No uptime pinger or Render service is configured. Never use this preview for real payments.

## Environment variables

- `NEXT_PUBLIC_API_URL`: leave empty to use the same-origin API proxy.
- `API_PROXY_TARGET`: server-side API origin, such as the Render service URL.

## Local setup

Use Node.js 20.9 or later. Install dependencies with `npm install`. Copy `.env.example` to `.env.local`, configure the API URL, and run `npm run dev`. Configure and run the server separately. Run `npm run lint`, `npm run typecheck`, and `npm run build` for checks.

## Main dependencies

Next.js, React, TypeScript, Tailwind CSS, Better Auth, Lucide React, Recharts, Sonner, Lenis, GSAP, Framer Motion and React Three Fiber/Drei. The manifest is the authoritative list; not every installed library is used on every route.

## Deployment and demo credentials

Live client: https://caternest-client.vercel.app. API: https://caternest-server.vercel.app. The demo admin email and password are configured with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in the server’s ignored `.env`; never commit or publish them. See the server README for deployment and OAuth details.

### Homepage cooking footage

Decorative clips, cropped and compressed from Pexels under the [Pexels License](https://www.pexels.com/license/) (commercial use and modification permitted; credit is optional). Pexels notes that additional rights can apply; do not suggest that depicted people endorse CaterNest. Clips are muted, 960px wide, and load on desktop only when relevant. Static posters are used for mobile, data saver, reduced motion, and failed playback.

- Hero chef: Kampus Production, [A Chef Cooking Food in the Kitchen](https://www.pexels.com/video/a-chef-cooking-food-in-the-kitchen-8626269/).
- Preparation: Kampus Production, [Chef Preparing All the Ingredients](https://www.pexels.com/video/chef-preparing-all-the-ingredients-8625875/).
- Cooking spices: Md Amir Umar, [Cooking Herbs and Spices in Oil](https://www.pexels.com/video/a-close-up-shot-of-cooking-herbs-and-spices-in-oil-4068140/).
- Serving: ROMAN ODINTSOV, [A Person Serving Food](https://www.pexels.com/video/a-person-serving-food-5657164/).

### Occasion imagery

The following illustrative photographs are used for the Occasion Journey, under the [Pexels License](https://www.pexels.com/license/). Commercial use and modification are permitted; attribution is optional. Imagery illustrates occasions, not a claim that a pictured venue is a CaterNest partner.

- Office: Aheed Baithul Nafia, [Conference Table and Chairs in an Empty Office](https://www.pexels.com/photo/conference-table-and-chairs-in-an-empty-office-17739892/).
- Wedding: Matheus Bertelli, [Decorated Tables in Restaurant](https://www.pexels.com/photo/decorated-tables-in-restaurant-16935913/).
- Birthday: Alejandra Montenegro, [Birthday Party Catering](https://www.pexels.com/photo/birthday-party-catering-16220888/).
- Outdoor: Ron Lach, [Food and Drinking Water on a Picnic Table](https://www.pexels.com/photo/food-and-drinking-water-on-a-picnic-table-10024438/).
- Family: Snapwire, [Heart Shaped Bread Beside Stainless Steel Fork](https://www.pexels.com/photo/no-person-food-traditional-table-65060/).
- Food detail: Olga Lioncat, [Delicious Served on Buffet Table](https://www.pexels.com/photo/delicious-served-on-buffet-table-7245480/).

### Dashboard fonts

Inter and Playfair Display are distributed under SIL Open Font License 1.1; license texts are in `public/fonts/`.

### Isolated dashboard QA fixtures
`node scripts/generate-dashboard-demo.mjs > /tmp/caternest-dashboard-demo.json` creates a clearly labelled synthetic 12-month fixture for mock browser tests. It only writes JSON to stdout and never connects to MongoDB or inserts bookings, payments, reviews, or revenue into any database. Never import those demo records into production.

### Decorative office video credits
- Admin, Manager and Customer: [A Woman Using a Laptop at Work](https://www.pexels.com/video/a-woman-using-a-laptop-at-work-8178937/) by Cedric Fauntleroy (Pexels).
- Login and Register: [A woman sitting at a desk in front of a computer](https://www.pexels.com/video/a-woman-sitting-at-a-desk-in-front-of-a-computer-6172657/) by RDNE Stock project (Pexels).
- Both are used under the [Pexels free license](https://www.pexels.com/license/). Clips are trimmed and crossfaded for looping, without sound, encoded as 1080p H.264 and VP9. Each poster is the first frame of that processed clip. Videos are not requested for mobile, reduced-motion or data-saving/slow connections, and pause in background tabs. The depicted people do not endorse CaterNest.

### First-entry loader video
- [Two people walking through a restaurant](https://www.pexels.com/video/two-people-walking-through-a-restaurant-with-a-table-27967697/) by Orhan Pergel, used and trimmed under the [Pexels License](https://www.pexels.com/license/). The video shows patrons entering a café, not an endorsement by the people or venue. The 1080p muted excerpt is loaded only for the first entry on suitable desktop connections; the poster is its first frame.
