# 🇮🇳 BharatBlog — Premium Indian Culture & Travel Blogging Platform

> A modern, feature-rich single-page blogging platform built with **React 19** and **Vite 8**, dedicated to inspiring stories of India's culture, heritage, destinations, and progress.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Design & Aesthetics](#-design--aesthetics)
- [Features](#-features)
- [Tech Stack](#-tech-stack--dependencies)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Future Roadmap](#-future-roadmap)

---

## 🌟 Overview

**BharatBlog** is a premium blogging platform UI built entirely with React and Vanilla CSS (no external UI library). It features a responsive three-column dashboard layout on desktop, custom SVG line art, and rich interactivity — including a theme selector, language switcher, bookmarks filter, featured carousel, category tabs, comment threads, and post sorting — all with full `localStorage` persistence.

---

## 🎨 Design & Aesthetics

BharatBlog is crafted around premium visuals and micro-interactions:

| Feature | Description |
|---|---|
| 🎨 **Warm Terracotta Palette** | Light mode uses cream, sand & deep terracotta tones evoking a culturally rich atmosphere |
| 🌙 **Sleek Dark Mode** | Seamless toggle between Light & deep slate-gray Dark mode |
| 🖼️ **Custom SVG Line Art** | Integrated Taj Mahal sketch, Lotus logo, and background watermarks |
| ✨ **Micro-animations** | Smooth HSL-tailored transitions, hover lift effects, and ripple buttons throughout |

---

## ✨ Features

### 🗂️ Layout
- **Three-Column Dashboard** (Desktop):
  - **Left Sidebar** — Navigation (Home, Categories, Authors, Trending, Bookmarks), quick "Write" button, About/Contact sections, and an "Incredible India" social media widget
  - **Center Feed** — Auto-rotating Featured Carousel + vertical card grid of blog posts
  - **Right Widgets** — Popular categories list, Tagore Quote of the Day (with lotus watermark), and a Newsletter subscription widget

### 📰 Content & Browsing
- 🎠 **Featured Carousel** — Auto-rotating banner with manual indicator-dot controls
- 🔍 **Global Search** — Instantly filters posts by title, excerpt, author, or body content
- 🏷️ **Category Tabs** — One-click filtering by topic (Culture, Travel, Heritage, etc.)
- 🔥 **Trending Sort** — Re-orders posts by likes count (descending)
- 👥 **Authors Directory** — Card deck of all authors with post counts; click to filter by writer

### 🔖 Interaction
- ❤️ **Like & Bookmark** — Toggle per-post; "Bookmarks" tab shows only saved articles
- 💬 **Comment Threads** — Post comments with name/content, dynamic avatars, and per-comment deletion
- 📤 **Link Sharing** — Copy post link to clipboard with toast confirmation

### ✍️ Publishing
- 📝 **Create Post Modal** — Form with validation, Indian-themed cover image presets, author info, and auto read-time calculation

### 🔔 UX Polish
- 🔔 **Notifications Bell** — Dropdown with recent activity & site update logs
- 🌐 **Language Selector** — EN / HI switcher (mock)
- 💾 **State Persistence** — Full `localStorage` sync (v3 schema) for blogs, comments, bookmarks, and theme
- 📬 **Newsletter Widget** — Email validation, send animation, and Taj Mahal sketch backdrop
- 🍞 **Toast Alerts** — Non-blocking animated notifications for publish, bookmark, delete, and share actions

---

## 🛠️ Tech Stack & Dependencies

| Category | Technology | Version |
|---|---|---|
| UI Framework | React | ^19.2.6 |
| Build Tool | Vite | ^8.0.12 |
| Icons | lucide-react | ^1.17.0 |
| Styling | Vanilla CSS (Custom Properties + Grid/Flex) | — |
| Linting | ESLint + react-hooks + react-refresh plugins | ^10.3.0 |
| Language | JavaScript (ES6+) | — |

> **No external UI library** (no Bootstrap, Tailwind, or MUI). All layouts, animations, and components are hand-crafted in Vanilla CSS.

---

## 📐 Project Architecture

```
Simple Blog UI (ReactJS)/
├── index.html                  # Entry HTML — viewport meta, Google Fonts link
├── vite.config.js              # Vite + @vitejs/plugin-react config
├── package.json                # Project metadata, scripts & dependencies
├── eslint.config.js            # ESLint flat-config rules
├── .gitignore                  # Git ignore rules
├── public/                     # Static assets (favicon, icons)
└── src/
    ├── main.jsx                # React root render (StrictMode)
    ├── App.jsx                 # 🏛️ Central State Hub — localStorage sync, all handlers, layout
    ├── index.css               # 🎨 Design System — CSS variables, grid, animations, dark mode
    ├── App.css                 # Supplementary / utility styles
    └── components/
        ├── BlogCard.jsx        # Post preview card (metadata, bookmark/like/delete triggers)
        ├── BlogList.jsx        # Grid wrapper mapping filtered posts → BlogCard
        ├── BlogDetail.jsx      # Full-read view: content, actions, comments thread
        ├── NewPostModal.jsx    # Publish modal with form validation & cover presets
        └── Toast.jsx           # Animated floating notification component
```

### Data Flow

```
       [ App.jsx ] ←── State: blogs, likedBlogs, bookmarks, theme, language, tab, search
        │    │    │
        │    │    └──→ [ Toast.jsx ]        Displays status notifications
        │    │
        │    ├──→ [ BlogDetail.jsx ]        Full read mode, comments, like/share
        │    │
        │    ├──→ [ NewPostModal.jsx ]      Form validator, image presets, save handler
        │    │
        │    └──→ [ BlogList.jsx ]
        │              │
        │              └──→ [ BlogCard.jsx ]  Preview card, bookmark/delete triggers
        │
        └── localStorage (v3)               Persists blogs, comments, bookmarks, theme
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** v18.0.0 or higher
- **npm** v9+ (bundled with Node.js)

### Installation

**1. Clone the repository:**
```bash
git clone https://github.com/jash1509/Simple-Blog-UI-ReactJS-.git
cd "Simple Blog UI (ReactJS)"
```

**2. Install dependencies:**
```bash
npm install
```

**3. Start the development server:**
```bash
npm run dev
```

Open your browser at the URL shown in the terminal (typically `http://localhost:5173`).

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Generates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally for preview |
| `npm run lint` | Runs ESLint across the entire codebase |

---

## 🔮 Future Roadmap

- ✍️ **Rich Markdown Editor** — WYSIWYG editor for richer article bodies
- 🏷️ **Multi-Tag Support** — Allow posts to have multiple keyword tags
- 📂 **Cloud Backend** — RESTful Node.js/Express API backed by PostgreSQL or MongoDB
- 🔐 **Author Authentication** — JWT / OAuth to restrict create/delete to logged-in users
- 🖼️ **Image Uploads** — Cloudinary or AWS S3 integration for custom cover images
- 🌐 **Full i18n** — Complete Hindi (and regional language) content translation

---

## 📄 License

This project is built for internship/educational purposes.

---

<div align="center">
  Made with ❤️ for Incredible India 🇮🇳
</div>
