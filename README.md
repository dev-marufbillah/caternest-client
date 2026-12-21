# CaterNest client

CaterNest is a catering marketplace and booking dashboard connecting customers with catering managers. This repository contains the Next.js frontend. **Payments are sandbox-only; no real money is transferred.**

- Live client: https://caternest-client.vercel.app
- Live API / health: https://caternest-server.vercel.app/api/health
- Server repository: https://github.com/dev-marufbillah/caternest-server
- Client repository: https://github.com/dev-marufbillah/caternest-client
- Repository access depends on the owner’s GitHub visibility settings.

## Features and role flows

- Public: responsive home, search/category/price filters, sorting and pagination, package details, About, Contact, login/register and a custom 404.
- Customer: request a booking, check status, pay confirmed or later eligible bookings in the Stripe test mode, view payments and printable records, submit one review after completion and payment, manage profile and notifications.
- Manager: maintain own packages, handle booking transitions and view own payment records.
- Admin: manage users/roles and categories, oversee bookings and payments, manually flag bookings for review, and see overview charts.
- UI: role-scoped dashboards, accessible reduced-motion fallback, a one-per-tab-session loader, navigation and scroll reveal. CaterNest Assistant sends requests to the server; the Gemini key is never shipped to the browser.
- Payment charts and summary figures distinguish sandbox from real revenue. Demo payment fixtures are local-only, simulated, and are not provider-verified.

## Stack and npm dependencies

Next.js App Router, React, TypeScript, Tailwind CSS and Better Auth. UI packages include Lucide React, Recharts, Sonner, Lenis, GSAP, Motion / Framer Motion and React Three Fiber/Drei. `package.json` and lockfile are the authoritative list; not every dependency is used on every page. The API uses Express, MongoDB, Zod and JOSE.

## Environment variables

Copy `.env.example` to `.env.local`. Names only (do not commit values):

- `NEXT_PUBLIC_API_URL` — leave empty to use the same-origin proxy.
- `API_PROXY_TARGET` — backend origin for the Next.js server-side proxy; local default is `http://127.0.0.1:4000`.

Set server-side MongoDB, authentication, Google, Gemini and sandbox variables in the separate server project; see its `.env.example` and README. Never put server secrets in a `NEXT_PUBLIC_` variable.

## Local development and tests

1. Install Node.js 20.9+ and start a local MongoDB server.
2. Configure and start the server according to its README, including the exact local client origin and matching Better Auth/JWKS URLs.
3. Run `npm install`, copy and configure `.env.local`, then run `npm run dev`.
4. Run `npm run typecheck`, `npm run lint`, and `npm run build`. For server tests run `npm test` from the server repository.
5. Use a test customer to request a package, sign in as its manager to confirm, initiate sandbox checkout as the customer, then advance the booking to Completed before writing a review. No real payment occurs. Use the seeded admin and manager credentials from server environment configuration, not from source control.

## Known limitations

- Stripe test mode transfers no real money. The server verifies the Stripe session; an uncertain attempt remains locked for reconciliation. The optional webhook requires a signing secret. Test conversion: BDT 120 = USD 1, rounded to the nearest US cent; minimum USD 0.50. Success card: `4242 4242 4242 4242`; decline: `4000 0000 0000 0002` (future expiry and any CVC).
- Google OAuth requires correctly configured Google Cloud origins and redirect URI and a real user to approve interactive login. The full Google login has not been independently verified.
- Serverless in-memory rate limiting is per instance, not a shared production abuse-control solution. The server repository includes a 15-minute GitHub Actions health check; schedules can be delayed and do not prevent Vercel cold starts. Configure independent alerts if uptime matters. The live services run on Vercel, not Render.
- Stock photographs and videos are illustrative and do not imply a partner endorsement. Contact details, office location, newsletter and official social accounts are not published. Verify AI suggestions and package availability.
- The admin account and passwords are configured outside Git. Do not put credentials into a README, issue, screenshot, or public repository. Rotate any credential that has been exposed.

## Code and dependency licences

The package metadata declares ISC for this project, but this repository does not currently include a project licence file. The repository owner should confirm the intended licence and provide its text before relying on a licence grant. Third-party dependencies have their own licences; the Stripe SDK is used by the separate server, and Stripe service use is subject to Stripe's terms. Media and font licences are documented below.

## Media sources and licences

All video is muted. Responsive clients use static posters for mobile, reduced-motion and constrained connections. The video asset total is approximately 13 MiB at this revision; see the items below. Pexels images/videos are illustrative and subject to the linked licence. Font licence files are included in `public/fonts/`.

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
- Login and Register: [Woman Entering Building](https://www.pexels.com/video/woman-entering-building-10238036/) by Josh Tavernier / iCapture Media (Pexels), trimmed to a muted 720p H.264 loop (about 566 KiB); poster is an early frame showing the subject.
- These clips are used under the [Pexels free license](https://www.pexels.com/license/). Clips are trimmed for looping without sound; dashboard footage uses H.264. Videos are not requested for mobile, reduced-motion or data-saving/slow connections, and pause in background tabs. The depicted people do not endorse CaterNest.

### First-entry loader video
- [Two people walking through a restaurant](https://www.pexels.com/video/two-people-walking-through-a-restaurant-with-a-table-27967697/) by Orhan Pergel, used and trimmed under the [Pexels License](https://www.pexels.com/license/). The video shows patrons entering a café, not an endorsement by the people or venue. The 720p muted excerpt is loaded only for the first entry on suitable desktop connections; the poster is its first frame.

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
- Denys Gromov: [waiter carrying food video, 5820011](https://www.pexels.com/video/close-up-waiter-hands-carrying-food-5820011/). Encoded at 720p with a still poster; no video download on mobile, save-data, slow connections or reduced motion.

### About and Contact media
Both videos and their posters are illustrative stock footage, not depictions of CaterNest employees or partners. They are muted and only load as video on suitable connections and motion settings. Each video has been transcoded to 720p H.264 and has a WebP poster.
- About: Taryn Elliott, [chefs working in a restaurant kitchen](https://www.pexels.com/video/a-group-of-chefs-busy-working-in-the-restaurant-kitchen-3768941/).
- Contact: Antoni Shkraba, [customer support worker with headset and computer](https://www.pexels.com/video/a-woman-talking-to-someone-using-a-headset-while-using-a-computer-8048328/).
- Story photo: Matheus Bertelli, [table setting](https://www.pexels.com/photo/elegant-table-setting-17315407/).
- Media subject to the [Pexels license](https://www.pexels.com/license/); map by [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), shown as a general reference rather than an office address.

### Package detail backgrounds
Illustrative scenes, not footage of the listed caterer. Wedding: [Andrey Kirievskiy, wedding reception](https://www.pexels.com/video/table-set-up-and-arrangements-for-a-wedding-reception-3122106/). Corporate: [fauxels, colleagues having lunch](https://www.pexels.com/video/a-group-of-people-eating-pizza-while-on-break-at-the-workplace-3252971/). Other categories use the previously credited Denys Gromov service video. Both are used under the [Pexels license](https://www.pexels.com/license/); the 720p wedding and corporate clips are muted and disabled in favour of its poster on mobile, slow connections and reduced motion.
