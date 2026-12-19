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

### Dashboard reception artwork and fonts

The dashboard and authentication background is a photograph by Kampus Production: [Woman using a laptop at a café counter](https://www.pexels.com/photo/woman-in-beige-long-sleeves-using-a-laptop-6684764/), provided under the [Pexels License](https://www.pexels.com/license/). The dashboard uses an unblurred, fixed full-screen photograph and a 20% cream tint; only the translucent content panels use backdrop blur. Mobile uses [a portrait of a barista with a laptop](https://www.pexels.com/photo/concentrated-barista-using-laptop-at-workplace-4349961/) by Ketut Subiyanto, also under the [Pexels License](https://www.pexels.com/license/). Free stock videos were reviewed but did not match the requested scene; desktop uses slow Ken Burns and limited pointer/scroll parallax instead. Motion is disabled on mobile, reduced-motion and data-saving connections. Authentication pages retain their subtler treatment. Motion pauses on hidden tabs and slow/data-saving connections; mobile, touch and reduced-motion settings use a still image. No video is loaded. Inter and Playfair Display are distributed under SIL Open Font License 1.1; license texts are in `public/fonts/`.

### Isolated dashboard QA fixtures
`node scripts/generate-dashboard-demo.mjs > /tmp/caternest-dashboard-demo.json` creates a clearly labelled synthetic 12-month fixture for mock browser tests. It only writes JSON to stdout and never connects to MongoDB or inserts bookings, payments, reviews, or revenue into any database. Never import those demo records into production.

Dashboard photo: Ketut Subiyanto, [Happy diverse colleagues working on laptop](https://www.pexels.com/photo/happy-diverse-colleagues-working-on-laptop-4350084/), original 5842 × 3895, Pexels free license; resized to 2560 px wide without upscaling.
