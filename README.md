# STREAMFLIX — Responsive Streaming Web Application

A responsive, Netflix-inspired streaming web application built with strictly separated **HTML5**, **CSS3**, and **vanilla JavaScript** (zero frameworks, zero build step). Designed around a clean, dark editorial interface (`#111111` background, `#1a1a1a` surfaces, `#303030` borders, `#d7a765` accent) with crisp typography and smooth client-side interactivity.

**Repository:** [mohammadsameernawaaz-byte/streamflix-clone](https://github.com/mohammadsameernawaaz-byte/streamflix-clone)

---

## Key Features

- **Sticky Navigation Bar** — Quick links to **Home**, **About**, **Support**, and **Contact** (plus live search input and account access).
- **Featured Hero Showcase** — Full-width spotlight (*Nightfall Protocol*) with match score, year, maturity rating, duration/seasons, synopsis, **Play Now** / **+ Add to My List** actions, and hero slideshow controls (`01 / 04`).
- **Live Search Filtering** — Instantly filters titles across all rows by name or genre, with an empty-state message when nothing matches.
- **Genre Filter Bar** — One-click filtering by category (`All`, `Action`, `Sci-Fi`, `Thriller`, `Drama`, `Mystery`).
- **Persistent "My List" (`localStorage`)** — Add or remove movies and shows from your personal list with state saved across page refreshes.
- **Title Details & Mock Player Modal** — Click any card or **Play Now** to view full details and toggle a mock Play/Pause player (closes via button, backdrop click, or `Escape` key).
- **Support / Contact Modal** — Built-in contact form with Name, Email, and Message validation and submission confirmation.
- **Responsive Layout** — Adapts smoothly across desktop, laptop, and mobile viewports.

---

## Project Structure

```text
streamflix-clone/
├── index.html   # Semantic page structure, navbar, hero, rows, modals, footer
├── styles.css   # Dark theme variables, layout grids, hover states, media queries
├── app.js       # Search, genre filtering, My List persistence, modal & slider logic
└── README.md    # Project documentation
