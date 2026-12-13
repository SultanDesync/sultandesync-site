# SultanDesync Website (`sultandesync.com`)

Static landing page for **SultanDesync** — showcasing **Null Horizon** alongside released flight-control and story mods (**Ready From Orbit**, **Absolute Flight**, and **AbsoluteHOTAS**).

Zero build step required: pure HTML5, CSS3, and vanilla JavaScript.

## Structure

- `index.html` — Main landing page
- `404.html` — Custom 404 page
- `assets/styles.css` — Dark orbital/cockpit telemetry theme
- `assets/app.js` — Click-to-load YouTube embeds, gallery filters, and lightbox
- `assets/img/` — Web-optimized `.webp` screenshots/concept art + `og-card.jpg`
- `_headers` — Cloudflare Pages security & image cache headers

## Updating Content

- **Swap or add trailers:** Update `data-video-id="..."` on any `.yt-facade` button and its fallback YouTube `href`.
- **Update gallery images:** Drop optimized `.webp` files in `assets/img/` and add matching `<button class="gallery-item">` entries in `index.html`.

## Deploying on Cloudflare Pages

1. In the Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `SultanDesync/sultandesync-site` (branch `main`).
3. Leave **Framework preset** as `None`, **Build command** blank, and **Build output directory** as `/`.
4. After deployment, open **Custom domains** → **Set up a custom domain** → add `sultandesync.com` (and optionally `www.sultandesync.com`).
