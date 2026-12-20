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
- Login and Register: [Woman Entering Building](https://www.pexels.com/video/woman-entering-building-10238036/) by Josh Tavernier / iCapture Media (Pexels), trimmed to a 1080p H.264 loop (3.4 MB); poster is an early frame showing the subject.
- These clips are used under the [Pexels free license](https://www.pexels.com/license/). Clips are trimmed for looping without sound; dashboard footage uses H.264 and VP9. Videos are not requested for mobile, reduced-motion or data-saving/slow connections, and pause in background tabs. The depicted people do not endorse CaterNest.

### First-entry loader video
- [Two people walking through a restaurant](https://www.pexels.com/video/two-people-walking-through-a-restaurant-with-a-table-27967697/) by Orhan Pergel, used and trimmed under the [Pexels License](https://www.pexels.com/license/). The video shows patrons entering a café, not an endorsement by the people or venue. The 1080p muted excerpt is loaded only for the first entry on suitable desktop connections; the poster is its first frame.

### Package imagery and service video
The following illustrative stock photographs are cropped and converted to WebP. They are examples, not photographs of specific CaterNest partners or their actual dishes. [Pexels license](https://www.pexels.com/license/) permits free use subject to its terms.

- Craig Adderley: [wedding table, 2306281](https://www.pexels.com/photo/tables-with-flower-decors-2306281/)
- Matheus Bertelli: [wedding reception, 16120244](https://www.pexels.com/photo/tables-at-wedding-reception-venue-16120244/); [table setting, 17315407](https://www.pexels.com/photo/elegant-table-setting-17315407/)
- Mikhail Nilov: [office lunch, 8102212](https://www.pexels.com/photo/smiling-colleagues-eating-in-kitchen-at-office-8102212/)
- Karolina Grabowska: [catering table, 6222](https://www.pexels.com/photo/lunch-table-iii-6222/)
- Jonathan Borba: [dessert table, 5610325](https://www.pexels.com/photo/festive-table-with-sweets-and-cake-5610325/)
- Alexander Mass: [celebration desserts, 33038492](https://www.pexels.com/photo/colorful-dessert-table-at-an-outdoor-celebration-33038492/)
- Natalia S: [picnic kebab, 25463409](https://www.pexels.com/photo/kebab-on-a-plate-during-picnic-25463409/)
- Ron Lach: [picnic table, 10024438](https://www.pexels.com/photo/food-and-drinking-water-on-a-picnic-table-10024438/)
- Muhammad Khawar Nazir: [meal spread, 35552990](https://www.pexels.com/photo/delicious-indian-meal-spread-with-rice-and-sides-35552990/)
- Yan Krukau: [family dinner, 8818660](https://www.pexels.com/photo/people-having-a-conversation-over-dinner-8818660/); [food on table, 8818732](https://www.pexels.com/photo/plates-of-food-on-the-table-8818732/)
- Shameel mukkath: [rice and meat, 14731626](https://www.pexels.com/photo/a-plate-of-rice-with-vegetables-and-meat-14731626/); [spiced rice, 14731637](https://www.pexels.com/photo/a-plate-of-rice-with-vegetables-and-spices-14731637/)
- Denys Gromov: [waiter carrying food video, 5820011](https://www.pexels.com/video/close-up-waiter-hands-carrying-food-5820011/). Encoded at 1080p with a still poster; no video download on mobile, save-data, slow connections or reduced motion.

### About and Contact media
Both videos and their posters are illustrative stock footage, not depictions of CaterNest employees or partners. They are muted and only load as video on suitable connections and motion settings. Each video has been transcoded to 1080p H.264 and has a WebP poster.
- About: Taryn Elliott, [chefs working in a restaurant kitchen](https://www.pexels.com/video/a-group-of-chefs-busy-working-in-the-restaurant-kitchen-3768941/).
- Contact: Antoni Shkraba, [customer support worker with headset and computer](https://www.pexels.com/video/a-woman-talking-to-someone-using-a-headset-while-using-a-computer-8048328/).
- Story photo: Matheus Bertelli, [table setting](https://www.pexels.com/photo/elegant-table-setting-17315407/).
- Media subject to the [Pexels license](https://www.pexels.com/license/); map by [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), shown as a general reference rather than an office address.

### Package detail backgrounds
Illustrative scenes, not footage of the listed caterer. Wedding: [Andrey Kirievskiy, wedding reception](https://www.pexels.com/video/table-set-up-and-arrangements-for-a-wedding-reception-3122106/). Corporate: [fauxels, colleagues having lunch](https://www.pexels.com/video/a-group-of-people-eating-pizza-while-on-break-at-the-workplace-3252971/). Other categories use the previously credited Denys Gromov service video. Both are used under the [Pexels license](https://www.pexels.com/license/); the 720p wedding and corporate clips are muted and disabled in favour of its poster on mobile, slow connections and reduced motion.
