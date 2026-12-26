# Online Book Management System (BookVerse)

A modern, full-featured Single Page Application (SPA) for digital book retail and catalog administration built with React 18, CSS Design Tokens, and Node.js.

## 🚀 Live Demo
- **Vercel Production URL:** https://bookverse-online.vercel.app

---

## 🔑 Admin Login Credentials
- **Role:** Administrator
- **Email:** `admin@bookverse.in`
- **Password:** `admin123` (or click 1-Click "Login as Admin" in Sign In modal)

---

## 🛠️ Features
- **Bilingual Literature Storefront:** Hindi & English literature discovery (Munshi Premchand classics, Bachchan poetry, self-help & mythology).
- **Instant Filtering Engine:** Multi-attribute filter by title, author, category, language, and price in Indian Rupees (₹).
- **Interactive UI Micro-Interactions:** Scale-bounce wishlist hearts, cart counter badges, and debounced 1.5s action feedback.
- **Admin Management Panel:**
  - Revenue analytics dashboard & order statistics
  - Full CRUD inventory management (Add/Edit/Delete books)
  - Customer order fulfillment (Pending / Shipped / Delivered / Cancelled)
  - Registered user management & role promotion
- **Dark/Light Theme Engine:** Powered by CSS Custom Properties (Zero runtime latency).

---

## 💻 How to Run Locally

### Option 1: Direct Browser Access
Simply double-click `index.html` or open it in any web browser.

### Option 2: Node.js Dev Server
```bash
# Run the local static server
node serve_static.js
```
Then open `http://localhost:3000` in your web browser.

---

## 📂 Project Structure
```
online-bookstore/
├── index.html        # HTML5 entry point with React 18 & Babel CDN scripts
├── app.js            # React SPA core components, routing, Context API & Admin Panel
├── styles.css        # CSS Design Tokens, dark mode tokens & responsive grid styles
├── mockData.js       # Initial catalog, demo users, orders & reviews database
├── serve_static.js   # Lightweight Node.js dev server
├── vercel.json       # Vercel deployment routing config
└── package.json      # Project dependencies & scripts
```
