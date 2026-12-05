# Marchand — React E-commerce Catalog

A small multi-page e-commerce storefront built with React + Vite, React Router DOM,
Tailwind CSS and the public FakeStoreAPI.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static `dist/` folder.

## Deploy to Netlify

**Option A — drag and drop**
1. Run `npm run build` locally.
2. Go to https://app.netlify.com/drop and drag the `dist` folder onto the page.
3. Netlify gives you a live URL immediately.

**Option B — connect a Git repo (recommended)**
1. Push this project to a GitHub repository.
2. In Netlify: "Add new site" → "Import an existing project" → pick the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

Because this is a single-page app using React Router (BrowserRouter), Netlify needs a
redirect rule so refreshing a route like `/products/category/electronics` doesn't 404.
A `public/_redirects` file is already included with:

```
/*  /index.html  200
```

## What's implemented

- **5+ pages**: Home, About, Products (catalog), Product Details, Cart, Contact, 404
- **Nested routing**: `/products` is a shared layout (department sidebar + search bar)
  with an index route and a `/products/category/:categoryName` child route
- **Dynamic routing**: `/product/:productId` reads the id via `useParams()` and fetches
  that single product
- **URL search params**: search text and sort order on the catalog page are stored in
  `useSearchParams()`, so the URL reflects filters and is shareable/bookmarkable
- **API integration**: live data from https://fakestoreapi.com (products, categories,
  single product) via a custom `useFetch` hook with loading + error states
- **Form + validation**: the Contact page validates required fields and email format,
  shows inline errors, and confirms successful submission
- **Cart**: global state via `useReducer` + `useContext`, persisted to `localStorage`
- **Hooks used**: `useState`, `useEffect`, `useRef`, `useId`, `useContext`, `useReducer`,
  custom `useFetch`
- **Router features**: `Link`, `NavLink`, `useParams`, `useSearchParams`, `useNavigate`,
  nested `<Route>` + `<Outlet>`
