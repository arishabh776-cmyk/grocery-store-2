# Harvest & Co.

A neighborhood grocery delivery app — browse, add to basket, and check out.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs static files to `dist/`.

## Deploy to Netlify

**Option A — drag and drop (fastest)**
1. Run `npm run build` locally.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the `dist` folder onto the page.

**Option B — connect to Git (recommended for ongoing edits)**
1. Push this project to a GitHub repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

## Project structure

```
src/
  components/
    Header.jsx          top nav, search, category chips
    FeaturedBanner.jsx   hero "today's pick" banner
    ProductCard.jsx      individual product tile
    CartDrawer.jsx        slide-out basket
    Checkout.jsx          delivery + payment + confirmation flow
    FreshStamp.jsx        rotated badge ("Picked Today", etc.)
  data.js                 product catalog
  App.jsx                 top-level state and layout
  index.css               Tailwind + custom design tokens
```

## Notes

- Payment in `Checkout.jsx` is a mock form — no real payment processor is wired up.
- Product images are emoji placeholders; swap the `emoji` field in `data.js` for real photo URLs whenever you're ready (update `ProductCard.jsx` and `FeaturedBanner.jsx` to render `<img>` instead).
