# The Becoming Co. – prototype

Prototype for the Opinodo Build Challenge (Dec 2026). Plain HTML/CSS/JS, no build step.

**Pages:** home · journal (blog with ad slots) · article · free planner sign-up · thank-you/download · shop · checkout (mock) · creator partners · Instagram preview.

**Demo flows**
- `free-planner.html?src=panel` – shows the $2 survey-community bonus for invited users
- `shop.html?ref=creatorname` – creator referral link (50/50 share shown at checkout)
- `partners.html` – earnings calculator + partner link generator

All forms, payments and ad slots are placeholders. No real data, no API keys.

## Adding a new Instagram post to the site
1. Export the slides as JPG (1080×1350) and upload them to `assets/ig/` (e.g. `p7-1.jpg`, `p7-2.jpg`…).
2. Open `js/posts.js` and add a new entry at the top (id, title, slides, caption, url).
3. Commit — Cloudflare publishes it automatically. It appears on the home page and the Instagram page.
