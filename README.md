<div align="center">

#  Hedamo

### Product Disclosure Platform

*A comprehensive product disclosure platform for transparent supply chain tracking and producer-declared information*

![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Components-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

##  Quick Start

### Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will start at `http://localhost:5173` (or the next available port).

### Build for Production

```bash
npm build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

The project includes a `vercel.json` configuration file for seamless deployment:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect the Vite framework and deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

##  Project Structure

```
hedamo-disclosure-ui/
 src/
    components/         # Reusable UI components
       ui/            # shadcn/ui base components (badge, button, card, input, select, skeleton)
       LoadingSkeleton.jsx
       ProductCard.jsx
       ProductFilters.jsx
       StatusBadge.jsx
    data/              # Mock/static data
       products.js
    lib/               # Utility functions
       utils.js
    pages/             # Page components
       ProductList.jsx
       ProductDetail.jsx
    App.jsx            # Main application component
    index.css          # Global styles and Tailwind setup
    main.jsx           # Application entry point
 public/                # Static assets
 index.html             # HTML entry point
 tailwind.config.js     # Tailwind CSS configuration
 vite.config.js         # Vite configuration
 package.json           # Project dependencies
```

##  Design Decisions

### Visual Design Philosophy

**Premium Institutional UI**: The interface is designed to feel professional, trustworthy, and calmsuitable for institutional use cases. Design choices include:

- **Calm Neutral Colors**: Subtle slate, amber, and emerald tones instead of loud primary colors
- **Minimal Shadows**: Soft `shadow-sm` on hover only; no aggressive drop shadows
- **Clean Typography**: System font stack with carefully considered hierarchy
- **Breathing Room**: Generous spacing throughout the interface

### Accessibility & Polish

**Duration-200 Transitions**: All interactive elements use consistent 200ms transitions (`transition-all duration-200`) for smooth, professional interactions.

**Visible Focus Rings**: Every focusable element has clear focus indicators (`focus-visible:ring-2`) following modern accessibility standards.

**Keyboard Navigation**: Product cards and all interactive elements support full keyboard navigation (Enter and Space keys).

### Disclosure Language

All UI text emphasizes transparency:
- Header states: "Producer-declared information (not independently verified)"
- Status badges reflect workflow stages (Draft, Submitted, Published) without implying external verification
- Component comments reinforce this messaging

### Technology Stack

- **React 19.2**: Latest React with modern hooks
- **Vite 7.2**: Lightning-fast dev server and optimized builds
- **Tailwind CSS 4.1**: Utility-first CSS framework
- **shadcn/ui components**: High-quality, accessible Radix UI components
- **Lucide React**: Clean, consistent icon set

##  Key Features

### Product List Dashboard

- **Search**: Filter products by name or producer
- **Category Filter**: Filter by product category (e.g., Textiles)
- **Status Filter**: Filter by workflow status (Draft, Submitted, Published)
- **Sorting**: Sort by name (A-Z, Z-A) or date (Latest/Oldest first)
- **Empty States**: Graceful messaging when no results match filters
- **Loading States**: Skeleton screens for better perceived performance

### Interactive Elements

- **Product Cards**: Clickable cards with hover effects and keyboard support
- **Status Badges**: Color-coded workflow indicators
- **Responsive Grid**: Adapts from 1 column (mobile) to 3 columns (desktop)

##  Assumptions & Constraints

1. **Single Page Application**: Currently displays product list only; ProductDetail page is implemented but not routed
2. **Mock Data**: Uses static product data from `src/data/products.js`
3. **No Backend**: This is a frontend-only application with no API integration
4. **No Authentication**: No user login or authorization
5. **Disclosure Focus**: All messaging emphasizes that information is producer-declared, not independently verified

##  Customization

### Adding New Products

Edit `src/data/products.js` to add or modify product data:

```javascript
{
  id: 4,
  name: "New Product",
  category: "Category Name",
  producer: "Producer Name",
  status: "Draft", // Draft | Submitted | Published
  updatedAt: "2026-01-06"
}
```

### Modifying Colors

Primary color scheme is defined in `src/index.css` using CSS custom properties. The design uses Tailwind's utility classes for calm neutral tones:

- **Draft**: `bg-slate-100 text-slate-700 border-slate-200`
- **Submitted**: `bg-amber-50 text-amber-700 border-amber-200`
- **Published**: `bg-emerald-50 text-emerald-700 border-emerald-200`

### Extending Components

All UI components are in `src/components/ui/` and follow shadcn/ui patterns. They accept standard React props and can be customized via className.

##  Author

Developed by Muhammad Altamash Rizwi.



