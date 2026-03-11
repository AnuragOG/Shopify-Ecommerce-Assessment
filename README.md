# 🛍️ Product Listing Page — React + Vite + Tailwind CSS

A clean, responsive mini e-commerce product listing UI built as part of a technical assessment.

## Tech Stack

- **React 18** — UI library
- **Vite** — lightning-fast dev server and build tool
- **Tailwind CSS v3** — utility-first styling
- **Fake Store API** — `https://fakestoreapi.com/products`

## Features

- ✅ Product grid with image, title, price, category, rating
- ✅ Search by title (live filter)
- ✅ Filter by category
- ✅ Sort by price (Low → High / High → Low)
- ✅ Loading skeletons while fetching
- ✅ Error state with retry
- ✅ Empty state for no results
- ✅ Add to Cart with count badge
- ✅ Cart drawer with item management
- ✅ Hover effects, transitions, accessible buttons
- ✅ Fully responsive (mobile → desktop)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky header with cart button
│   ├── CartDrawer.jsx      # Slide-out cart panel
│   ├── SearchAndFilter.jsx # Search + category + sort controls
│   ├── ProductGrid.jsx     # Grid layout orchestrator
│   ├── ProductCard.jsx     # Individual product card
│   ├── SkeletonCard.jsx    # Loading placeholder
│   ├── EmptyState.jsx      # No results UI
│   └── ErrorState.jsx      # Fetch error UI
├── context/
│   └── CartContext.jsx     # Global cart state (useReducer)
├── hooks/
│   └── useProducts.js      # Data fetching + filtering logic
├── App.jsx                 # Root component
├── main.jsx                # Entry point
└── index.css               # Tailwind + custom styles
```

## Design Decisions

- `useProducts` hook encapsulates all data + filter logic — components stay clean
- `CartContext` uses `useReducer` for predictable state transitions
- Memoised filtering with `useMemo` avoids unnecessary re-renders
- AbortController cleans up fetch on component unmount
- Staggered CSS animations give a polished "load-in" feel
- `line-clamp-2` on titles prevents layout shifts from long text
