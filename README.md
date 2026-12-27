# FreshCart

An e-commerce web app built with Next.js (App Router), React and Tailwind CSS. It uses the [Route E-commerce API](https://ecommerce.routemisr.com) as its backend.

## Features

- Browse, search, filter and sort products, categories and brands
- Product details with customer reviews
- Cart with coupon support, and a wishlist
- Checkout with cash on delivery or online payment (Stripe)
- Order history
- Sign up, sign in, password reset and profile management
- Saved shipping addresses
- Protected routes for signed-in users

## Tech Stack

- Next.js 16 and React 19
- Tailwind CSS 4
- Axios and jwt-decode
- Swiper, Lucide icons and React Hot Toast

## Getting Started

You need Node.js 20.19+, 22.13+ or 24+.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

No `.env` file is needed. The API URL is set in `src/lib/endpoints.js`.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Build for production         |
| `npm run start` | Run the production build     |
| `npm run lint`  | Check the code with ESLint   |

## Project Structure

```
src/
├── app/          # Pages and API routes
├── components/   # UI components
├── context/      # Auth, cart and wishlist state
├── lib/          # API client, endpoints and server fetching
└── proxy.js      # Redirects for protected and guest-only routes
```
