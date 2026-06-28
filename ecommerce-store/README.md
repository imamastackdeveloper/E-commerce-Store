# E-Commerce Product Store

A fully functional e-commerce product store built with vanilla HTML, CSS, and JavaScript. Products are fetched from the FakeStore API and displayed in a responsive, interactive interface with filtering, search, sorting, cart management, and dark/light mode support.

## Live Demo

[View Live Demo](https://your-demo-link.netlify.app) <!-- Replace with your deployed URL -->

## Features

- **Product Listing** — Fetch and display 20 products from FakeStore API with skeleton loading animation
- **Search** — Real-time, case-insensitive product search with custom debounced input (300ms)
- **Category Filtering** — Dynamically generated category buttons from API data
- **Sorting** — Sort by price (asc/desc), rating, and name
- **Combined Filters** — Search, category, and sort work simultaneously
- **Clear All Filters** — Single click resets all filter/sort/search state
- **Product Detail Modal** — Full-size image, description, rating with reviews, quantity selector (+/-), and Add to Cart
- **Shopping Cart** — Slide-in drawer with quantity controls, remove button, dynamic subtotal, and checkout flow
- **LocalStorage Persistence** — Cart contents and dark/light mode preference survive page refresh
- **Dark / Light Mode** — Toggle with persisted preference and no flash on load
- **Responsive Design** — Fully responsive from 320px mobile to 1200px+ desktop with hamburger menu
- **Wishlist** — Heart icon on cards saves items to a localStorage-backed wishlist
- **Pagination** — Shows 8 products initially with a "Load More" button for the next batch
- **Product Comparison** — Select 2-3 products and compare them side by side in a modal
- **Smooth Animations** — Fade + slide-up entrance, modal transitions, cart drawer slide
- **Error Handling** — Graceful API failure with retry button, image load fallbacks, empty states
- **Toast Notifications** — Custom toast messages for add/remove cart, wishlist, and errors

## Screenshots

<!-- Replace with actual screenshot paths after deployment -->
1. **Desktop Product Grid** — `screenshots/desktop-grid.png`
2. **Mobile View** — `screenshots/mobile-view.png`
3. **Cart Drawer Open** — `screenshots/cart-drawer.png`

## Technologies Used

- HTML5 (semantic markup)
- CSS3 (custom properties, grid, flexbox, animations, media queries)
- Vanilla JavaScript (ES6+ — async/await, fetch, array methods, closures, localStorage)
- Google Fonts (Inter)
- Font Awesome 6 (icons)
- FakeStore REST API

## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ecommerce-store-your-name.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd ecommerce-store-your-name
   ```

3. **Open in browser**
   - Open `index.html` directly in any modern browser, OR
   - Serve with a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```
     ```bash
     # Using VS Code Live Server extension
     # Right-click index.html → Open with Live Server
     ```

4. **No build step or npm install required** — the project is pure HTML/CSS/JS.

## What I Learned

This project reinforced the power of vanilla JavaScript for building complex, state-driven UIs without any framework. The biggest challenge was coordinating three simultaneous filter/search/sort operations without breaking each other — structuring the data pipeline as a series of pure array method calls (filter → filter → sort) made it clean and debuggable. Implementing the debounced search with a custom closure deepened my understanding of closures and timing. The localStorage persistence for both cart and theme taught me to carefully handle data serialization and restoration on page load. Preventing the "flash of wrong theme" required creative thinking about script loading order. Overall, building this from scratch without any libraries gave me a much deeper appreciation for what modern frameworks handle behind the scenes.

## Video Walkthrough

[Watch the walkthrough video](https://youtu.be/your-video-link) <!-- Replace with your YouTube/Drive link -->
*A 3-5 minute screen recording demonstrating all features.*

## Project Structure

```
ecommerce-store/
├── index.html           # Main HTML entry point
├── css/
│   ├── style.css        # Main styles (layout, components, responsive)
│   ├── dark-mode.css    # Dark mode CSS variable overrides
│   └── skeleton.css     # Skeleton loading shimmer animations
├── js/
│   ├── app.js           # Main entry point, orchestrator
│   ├── api.js           # fetch() + async/await API logic
│   ├── products.js      # Product card creation, rendering, pagination
│   ├── filters.js       # Search, category filter, sort, debounce
│   ├── cart.js          # Cart CRUD, localStorage, subtotal, badge
│   └── ui.js            # Modals, drawer, theme toggle, wishlist, comparison, toast
└── README.md
```

## Bonus Tasks Implemented

- Wishlist feature (heart icon, localStorage, wishlist view)
- Pagination (8 products per page, "Load More" button)
- Product comparison (select up to 3, side-by-side modal)
- Debounced search (custom closure-based 300ms debounce)
- Smooth animations (fade+slide-up, modal transitions, cart slide)
