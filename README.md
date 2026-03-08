# SneakerCo

A demo e-commerce website for the fake sneaker brand **SneakerCo**, built for testing an AI forum agent. All data is hardcoded; no backend required.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router v6

## Run locally

```bash
npm install
```

**For the full site (including forum that syncs for everyone):** run both in separate terminals:

```bash
# Terminal 1 — forum API (stores threads & answers in data/forum.json)
npm run server

# Terminal 2 — frontend
npm run dev
```

Open http://localhost:5173 (or the port Vite prints). The forum loads and saves data via the API so all users see the same threads and answers.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, featured products, categories, promo, why SneakerCo |
| `/products` | All sneakers with filters (brand, category, availability) |
| `/product/:id` | Product detail with size selector, description, features, care, accordions |
| `/shipping` | Shipping policy |
| `/returns` | Returns & exchanges policy |
| `/faq` | FAQ accordion |
| `/forum` | Community Q&A; Aria can post answers (run `npm run server` for sync) |
| `/about` | About SneakerCo and contact |

## Notes

- Product images are colored placeholders derived from each product’s color name.
- Navbar is sticky with blur on scroll; footer has links to all policy and info pages.
- Add to cart and bag icon are decorative (no functionality).
