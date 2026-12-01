# ZAYRA — Contemporary Clothing Brand & Atelier Storefront

Full-stack e-commerce application for **ZAYRA** built with the latest versions of:
- **Frontend**: Next.js `16.4.6` (App Router, JSX) + React `19.3.1` + Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) + Lucide Icons
- **Backend**: Express `5.3.0` (ESM)
- **Authentication**: Better Auth `1.7.28` + `@better-auth/mongo-adapter` `1.7.28`
- **Database**: MongoDB (`mongodb` `7.9.1` native driver for Better Auth + `mongoose` `9.13.1` for storefront models)

## Project Structure

```
ZAYRA/
├── package.json              # Root scripts (runs API + WEB concurrently)
├── client/                   # Next.js 16 + Tailwind v4 JSX storefront (port 3000)
│   ├── src/
│   │   ├── app/              # Home, /shop, /lookbook, /about, /faq, /contact, /sustainability, /size-guide, /orders/track, /product/[slug], /checkout, /wishlist, /login, /register, /account
│   │   ├── components/       # Navbar, CartDrawer, ProductCard, Footer, LookbookSection, AtelierBanner, EditorialQuote, Breadcrumbs, BackToTop, HomeCatalogSection, ProductImage
│   │   ├── context/          # StoreContext (bag persistence + wishlist sync + toasts)
│   │   └── lib/              # auth-client.js, api.js, catalog.js
└── server/                   # Express 5 + Better Auth + MongoDB API (port 5000)
    ├── .env                  # Environment config (add your MongoDB Atlas URI here)
    └── src/
        ├── index.js          # Express 5 entry point (mounts Better Auth before express.json)
        ├── config/db.js      # MongoClient + Mongoose connection manager
        ├── lib/auth.js       # Better Auth instance with MongoDB adapter
        ├── middleware/       # Session verification via fromNodeHeaders
        ├── models/           # Product, Order, Wishlist, Newsletter Mongoose schemas
        ├── routes/           # /api/products, /api/orders, /api/wishlist, /api/newsletter
        ├── data/             # Curated 12-item ZAYRA catalog seed data
        └── seed.js           # Manual seed command (npm run seed)
```

## Setup & Running

1. **Configure MongoDB Atlas** in `server/.env`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/zayra?retryWrites=true&w=majority
   ```
   *(The storefront and catalog API also run in a demo catalog fallback mode until your live Atlas URI is added; authentication, wishlist persistence, and MongoDB order storage activate automatically once `MONGODB_URI` is connected.)*

2. **Optional manual seed** (auto-seeds on first boot when the `products` collection is empty):
   ```bash
   npm run seed
   ```

3. **Run both Next.js & Express together**:
   ```bash
   npm run dev
   ```
   - Storefront: `http://localhost:3000`
   - API & Auth: `http://localhost:5000`

## Promo Codes
- `ZAYRA10` — 10% off order
- `ATELIER15` — 15% off order
