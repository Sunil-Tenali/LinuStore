# LinuStore 🛍️

**Click. Shop. Smile.**

LinuStore is a full-stack e-commerce application built with Next.js and Stripe, selling custom-designed tech-themed products including stickers and a Medieval Dragon-themed digital planner.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [How It Works](#how-it-works)
- [Key Components](#key-components)
- [Pre-deployment](#Pre-deployment)

---

## 🎯 Overview

LinuStore is a modern e-commerce storefront that enables users to browse, select, and purchase tech-themed merchandise. The application features:

- A curated product catalog with high-quality images
- A responsive shopping cart with real-time updates
- Secure payment processing via Stripe
- Optimized image loading for fast performance
- Global state management using React Context
- Server-side rendering for better SEO and performance

---

## ✨ Features

### Product Catalog
- **Tech Stickers**: CSS/HTML/JavaScript, Docker, Firebase, Next.js, Node.js, PostgreSQL, React.js
- **Medieval Dragon Planner**: High-resolution printable month planner with fantasy-inspired design

### Shopping Experience
- Real-time cart updates
- Item quantity management (add, remove, update)
- Cart badge showing total items (displays "9+" for high counts)
- Product image preview modals
- Detailed product descriptions

### Checkout & Payments
- Stripe integration for secure payments
- Complete checkout flow with order confirmation
- Payment success and cancellation handling
- Session-based order management

### Performance Optimization
- Low-resolution placeholder images for fast initial load
- Progressive image enhancement with medium-resolution images
- Optimized font loading
- Responsive design for all devices

## 🛠️ Tech Stack

**Frontend**
- [Next.js 16.2.4](https://nextjs.org) - React framework with SSR and API routes
- [React 19.2.4](https://react.dev) - UI library
- [React DOM 19.2.4](https://react.dev/reference/react-dom) - DOM rendering
- **CSS** - Custom styling with CSS variables and responsive design
- [Font Awesome 7.0.1](https://fontawesome.com) - Icon library

**Backend & Payments**
- [Stripe SDK 22.1.0](https://stripe.com) - Payment processing and product management
- Next.js API Routes - Serverless backend functions

**Development Tools**
- [ESLint 9](https://eslint.org) - Code linting and quality
- [Babel React Compiler 1.0.0](https://babeljs.io) - React optimization
- [@next/env](https://nextjs.org/docs/basic-features/environment-variables) - Environment variable management

---

## 📁 Project Structure

```
LinuStore/
├── app/
│   ├── api/
│   │   ├── checkout/route.js        # POST - Creates Stripe checkout session
│   │   └── products/route.js        # GET - Fetches products from Stripe
│   ├── cart/page.js                 # Shopping cart page
│   ├── contact/page.js              # Contact form page
│   ├── faq/page.js                  # FAQ page
│   ├── page.js                      # Home page with product catalog
│   ├── layout.js                    # Root layout (header, footer, providers)
│   ├── head.js                      # Meta tags and head elements
│   ├── error.js                     # Error boundary component
│   ├── not-found.js                 # 404 page
│   ├── globals.css                  # Global styles
│   ├── fanta.css                    # Design system & component styles
│   └── page.module.css              # Module-specific styles (if needed)
├── components/
│   ├── Cart.jsx                     # Cart icon with item count badge
│   ├── products.jsx                 # Products display (planner + stickers)
│   ├── ImageBanner.jsx              # Hero banner with CTA buttons
│   ├── EmailInput.jsx               # Newsletter email input
│   └── portal.jsx                   # Portal component for modals
├── context/
│   └── ProductContext.jsx           # Global cart state management
├── public/
│   ├── low_res/                     # Low-resolution product images
│   └── med_res/                     # Medium-resolution product images
├── success/
│   └── page.js                      # Payment success page
├── envConfig.js                     # Environment variable loader
├── next.config.mjs                  # Next.js configuration
├── jsconfig.json                    # Path aliases configuration
├── eslint.config.mjs                # ESLint rules
└── package.json                     # Dependencies and scripts
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Stripe account with API keys

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LinuStore
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   STRIPE_SECRET_KEY=sk_test_your_secret_key_here
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🏃 Running the Project

### Development
```bash
npm run dev
```
Starts the development server with hot-reload at `http://localhost:3000`

### Production Build
```bash
npm run build
```
Creates an optimized production build

### Start Production Server
```bash
npm start
```
Runs the production build locally

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality
---

## 🔄 How It Works

### Product Data Flow
1. Products and prices are stored in **Stripe Dashboard**
2. `/api/products` endpoint fetches active products and prices from Stripe
3. Home page displays products with descriptions and images

### Shopping Cart Flow
1. User clicks "Add to cart" button on a product
2. `ProductContext` stores item in global state
3. Cart button badge updates with new item count
4. User navigates to `/cart` page
5. Cart page displays all items with quantities

### Checkout Flow
1. User reviews cart and clicks "Checkout"
2. `/api/checkout` creates a Stripe checkout session
3. User is redirected to Stripe payment page
4. **On Success**: User is redirected to `/success` page
5. **On Cancel**: User is returned to `/cart` page

### Image Optimization
1. Low-resolution placeholder loads immediately
2. Medium-resolution image loads asynchronously
3. Smooth fade transition when high-res image is ready
4. Improves perceived performance

---

## 🔧 Key Components

### `Cart.jsx`
Displays shopping cart icon with item count badge. Linked to cart page.

### `products.jsx`
Renders product catalog with:
- Planner section with details and "Add to cart" button
- Stickers grid with preview modals
- Real-time cart integration

### `ProductContext.jsx`
Global state management for cart:
- `cart` object stores items by price ID
- `handleIncrement()` adds/updates/removes items
- Supports both quantity addition and direct setting
- Automatic removal when quantity ≤ 0

### `ImageBanner.jsx`
Hero section with:
- Progressive image loading (low-res → medium-res)
- Smooth opacity transition
- Call-to-action buttons
- Brand messaging

### `portal.jsx`
React Portal for modal rendering outside DOM hierarchy

### `EmailInput.jsx`
Newsletter signup form (structure ready for backend)

---

### Future Improvements
- [ ] Implement contact form backend integration
- [ ] Connect newsletter signup to email service
- [ ] Add FAQ content and search
- [ ] Implement cart persistence using localStorage or database
- [ ] Add product filtering and search functionality
- [ ] Add user accounts and order history
- [ ] Implement order confirmation emails
- [ ] Add product reviews and ratings
- [ ] Implement inventory management
- [ ] Add admin dashboard for product management

---



### Pre-deployment Checklist
- [ ] Set production Stripe keys
- [ ] Update `NEXT_PUBLIC_BASE_URL` to production domain
- [ ] Test checkout flow on staging
- [ ] Configure domain DNS
- [ ] Set up SSL/HTTPS
- [ ] Enable analytics
- [ ] Configure error tracking (e.g., Sentry)

---

## 👨‍💻 Development Notes

### Code Quality
- ESLint is configured for code quality
- Run `npm run lint` before committing
- Follow Next.js best practices and conventions

### Performance Tips
- Use Next.js Image component for images (currently using native `<img>`)
- Monitor Core Web Vitals in Vercel dashboard
- Keep API response times minimal
- Optimize bundle size with code splitting

### Debugging
- Use browser DevTools for frontend issues
- Check `npm run dev` terminal for server errors
- Use `console.error()` for error tracking
- Inspect Stripe webhook logs for payment issues

---

**Happy shopping! 🎉**
