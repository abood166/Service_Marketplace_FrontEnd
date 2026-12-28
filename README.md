# Services Marketplace Frontend

A responsive, interactive frontend prototype inspired by Khamsat. The project recreates a service marketplace experience using HTML, CSS, and vanilla JavaScript, with a focus on responsive layout, DOM manipulation, and browser-side state management.

**Live Demo:** [View the website](https://abood166.github.io/Service_Marketplace_FrontEnd/)

## Features

- **Responsive layout:** CSS Grid, Flexbox, and media queries adapt the interface to mobile, tablet, and desktop screens.
- **Service catalog:** 12 sample services organized into business services, programming and development, and email marketing.
- **Dynamic service details:** A reusable detail page displays the selected service using its URL parameter, including a description, sample pricing, delivery time, revisions, seller details, and related services.
- **Demo shopping cart:** Add or remove services, view the item count and total, and retain selections in browser local storage.
- **Theme preferences:** Light, dark, and system color modes, with the selected preference stored locally.
- **Responsive navigation:** Desktop navigation and a mobile-friendly dialog menu.
- **UI transitions:** Scroll-reveal animations and hover effects, with support for reduced-motion preferences.

## Technologies

HTML5 · CSS3 · Vanilla JavaScript (ES6+) · CSS Grid · Flexbox · Web Storage API · Intersection Observer API · Font Awesome

## Run locally

Clone the repository:

```bash
git clone https://github.com/abood166/Service_Marketplace_FrontEnd.git
cd Service_Marketplace_FrontEnd
```

Open the project with a local HTTP server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000) in your browser. No package installation or build process is required. An internet connection is needed for externally hosted icons, the reference brand's logo, and links to the original site.

## Project structure

```text
Service_Marketplace_FrontEnd/
├── index.html           # Main marketplace and service listings
├── service.html         # Reusable service detail page
├── css/
│   ├── style.css        # Shared layout and styling
│   ├── responsive.css   # Screen-size breakpoints
│   ├── themes.css       # Light and dark color palettes
│   ├── animations.css   # Transitions and reveal animations
│   └── service.css      # Service details and cart styling
├── js/
│   ├── main.js          # Navigation and mobile menu
│   ├── services-data.js # Sample service catalog
│   ├── service.js       # Dynamic detail rendering
│   ├── cart.js          # Demo cart and local storage
│   ├── theme.js         # Theme selection and persistence
│   └── animations.js   # Scroll-reveal behavior
└── img/                 # Local visual assets
```

## Scope

This is an independent educational and portfolio project, not an official Khamsat product. Service prices, sellers, ratings, and reviews are sample data. It has no backend, authentication, database, checkout, or real payment processing. Some navigation links lead to the original Khamsat website. Third-party branding and imagery belong to their respective owners.

## Author

**Abdullah Bdwan** — [GitHub](https://github.com/abood166) · [LinkedIn](https://www.linkedin.com/in/abdullah-bdwan/)
