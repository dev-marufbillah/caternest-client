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
