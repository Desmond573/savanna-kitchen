# Savanna Kitchen

## Project Description

A responsive restaurant website for **Savanna Kitchen**, a fictional modern African restaurant in Lagos, Nigeria. The site introduces the business, showcases its menu and allows visitors to interact with it: filter and search dishes, favourite meals, build an order (persisted in the browser) and send a validated contact message.

This project was built for the React JS Web Development assignment: a functional, responsive React application for a business of my choice.

## Technologies Used

- **React JS** (functional components, hooks, context)
- **React Router** for client-side navigation
- **Vite** for tooling and development server
- **JavaScript (ES6+)**
- **HTML / JSX**
- **CSS3** (custom properties, Flexbox, Grid, media queries)
- **localStorage** for persisting the order and favourites

## Features

### Pages

- **Home** (`/`) - business name, welcome message, introduction, hero illustration, featured dishes, FAQ accordion and calls to action.
- **About** (`/about`) - what the restaurant does, its history timeline, mission, vision and values.
- **Menu** (`/menu`) - all dishes rendered with `.map()`, live search, category filtering, favourites filter and a working order cart with quantity controls, subtotal and demo checkout.
- **Contact** (`/contact`) - address, phone, email and opening hours, plus a controlled contact form (full name, email, subject, message) with validation and success/error feedback.
- **404** - friendly not-found page for unknown routes.

### React concepts demonstrated

- **Components & JSX** - the UI is split into reusable components (`Navbar`, `Footer`, `DishCard`, `SectionHeading`, `FaqAccordion`, `ScrollToTop`).
- **Props** - `DishCard` receives a `dish` object plus optional `favorite` / `onToggleFavorite` props; `SectionHeading` configures each heading.
- **State (`useState`)** - search text, active category, favourites filter, accordion open state, form values, cart feedback.
- **Event handling** - `onClick`, `onChange`, `onSubmit` across the app.
- **Hooks** - `useEffect` (page titles, scroll-to-top on navigation, auto-hiding "Added" feedback), `useContext` (cart), `useMemo` (filtered dish list), custom hooks (`useLocalStorage`, `usePageTitle`).
- **Context** - `CartContext` shares the order between the navbar, menu and dish cards.
- **React Router** - `BrowserRouter`, `Routes`, `Route`, `NavLink` with active states, and a wildcard 404 route.
- **Forms & validation** - controlled inputs, required-field checks, email pattern validation and inline error messages.
- **Lists & array methods** - `.map()`, `.filter()`, `.reduce()` used throughout.

### Responsive design

Mobile-first-friendly layout built with CSS Grid and Flexbox, with media queries at 980px, 900px, 860px and 600px. The navigation collapses into a hamburger menu on small screens and the menu/cart, hero and form layouts stack vertically on phones and tablets.

## Installation

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Install the dependencies:

   ```bash
   npm install
   ```

## Running the Application

Start the development server:

```bash
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`).

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
savanna-kitchen/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/          # SVG illustrations
│   ├── components/      # Reusable UI components
│   ├── context/         # Cart context
│   ├── data/            # Dish menu data
│   ├── hooks/           # Custom hooks
│   ├── pages/           # Route-level pages
│   ├── App.jsx          # Routes and layout
│   ├── index.css        # Global stylesheet
│   └── main.jsx         # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

The app can be deployed to any static hosting platform that supports Vite builds, such as:

- **Netlify** - build command `npm run build`, publish directory `dist`
- **Vercel** - framework preset: Vite
- **Render** - static site with build command `npm run build` and publish directory `dist`

Because the site uses React Router with browser history, configure a redirect of all routes to `index.html` (SPA fallback) on the hosting platform.

## Notes

- Contact details (phone number, `.example` email address, address) are clearly identified sample data for this demo.
- The checkout is a demo: it shows a confirmation message but takes no payment and sends no data anywhere.
