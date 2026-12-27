# FreshCart — Full-Stack Next.js E-Commerce Application

A complete, responsive E-Commerce web application built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, **Axios**, **Swiper**, and the official **Route E-Commerce REST API**.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, Client Components, Route Handlers, `proxy.js` auth guard)
- **Styling:** Tailwind CSS v4 + Lucide React icons + Google Font (`Inter` via `next/font/google`)
- **State Management:** React Context API (`AuthContext`, `CartContext`, `WishlistContext`)
- **Networking & Auth:** Axios with interceptor, server-side cookie session (`/api/auth/session`), `jwt-decode`
- **UI & Feedback:** Swiper sliders, `react-hot-toast` notifications, `next/image` optimization

## Implemented Pages & Features

### Authentication
- `/login` — Sign in (`POST /api/v1/auth/signin`)
- `/register` — Sign up with validation (`POST /api/v1/auth/signup`)
- `/forgot-password` — Request reset code (`POST /api/v1/auth/forgotPasswords`)
- `/verify-code` — Verify 6-digit code (`POST /api/v1/auth/verifyResetCode`)
- `/reset-password` — Reset password (`PUT /api/v1/auth/resetPassword`)
- `/change-password` — Update logged-in user password (`PUT /api/v1/users/changeMyPassword`)
- `/api/auth/session` — Next.js Route Handler for cookie session sync & token verification (`GET /api/v1/auth/verifyToken`)
- `src/proxy.js` — Server-side route protection for private & guest routes

### Storefront (Listing & Details)
- `/` — Homepage (Hero slider, Category slider, Promo banner, Quick search, Popular Products, Latest Customer Reviews)
- `/products` — All Products listing with search, category/subcategory/brand filters, sorting, and pagination
- `/products/[id]` — Product Details with gallery, discounts, specs, **Full Reviews CRUD** (view, add, edit own, delete own), and related products
- `/categories` — Categories listing + interactive Subcategories explorer modal
- `/categories/[id]` — Category Details with subcategory filter chips and products
- `/brands` — Brands listing with search
- `/brands/[id]` — Brand Details and its products

### Cart, Wishlist, Payments & Orders
- `/cart` — Display, add, update quantity, remove item, clear cart, and apply coupon (`PUT /api/v2/cart/applyCoupon`)
- `/wishlist` — Display, add/remove toggle, and move to cart
- `/checkout` — Saved address selection, shipping form, **Cash on Delivery** (`POST /api/v1/orders/:cartId`) & **Online Payment via Stripe** (`POST /api/v1/orders/checkout-session/:cartId`)
- `/allorders` — User order history (`GET /api/v1/orders/user/:userId`) with payment & delivery status badges
- `/profile` — Update user data (`PUT /api/v1/users/updateMe/`) and full saved addresses CRUD (list, view details, add, remove)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.


## Production Build

```bash
npm run build
npm start
```
