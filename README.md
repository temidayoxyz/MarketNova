# MarketNova - Multi-Vendor Marketplace

MarketNova is a modern, responsive, multi-vendor e-commerce marketplace built with Next.js 15. It features a complete shopping experience from product discovery to checkout, along with dedicated dashboards for customers, vendors, and administrators.

## 🌟 Key Features

*   **🛍️ Multi-Vendor Cart & Checkout**: Add products from different vendors to a single cart. The checkout flow automatically groups items by vendor and simulates a complete order placement process.
*   **👥 Role-Based Dashboards**: 
    *   **Customer**: Track order history, manage wishlists, and view account settings.
    *   **Vendor**: Monitor sales statistics, view recent orders, and manage product listings.
    *   **Admin**: Oversee platform-wide analytics, total revenue, and active vendors.
*   **🔍 Search & Discovery**: Robust search functionality with category filtering, price sorting, and keyword matching.
*   **💾 Persistent State**: Fully functional frontend-only state management using Zustand with `localStorage` persistence. The app simulates a real backend, meaning your cart, orders, and sessions remain intact even after refreshing the page.
*   **🎨 Modern UI/UX**: A clean, accessible, and responsive design system built with Tailwind CSS, featuring soft shadows, rounded corners, and smooth transitions.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (with persist middleware)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Fonts**: Manrope (Google Fonts)

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔐 Demo Accounts

The application includes a simulated authentication system. You can log in using the following demo accounts to explore different roles:

*   **Customer**
    *   Email: `customer@example.com`
    *   Password: `password`
*   **Vendor**
    *   Email: `vendor@example.com`
    *   Password: `password`
*   **Admin**
    *   Email: `admin@example.com`
    *   Password: `password`

## 📁 Project Structure

*   `/app`: Next.js App Router pages and layouts.
    *   `/cart`: Shopping cart page.
    *   `/checkout`: Multi-step checkout flow.
    *   `/dashboard`: Role-specific dashboards (`/admin`, `/customer`, `/vendor`).
    *   `/product`: Product detail pages.
    *   `/search`: Search and filtering interface.
*   `/components`: Reusable React components (Navbar, Footer, ProductCard, etc.).
*   `/lib`: Utility functions, mock data, and Zustand store configurations (`store.ts`).
