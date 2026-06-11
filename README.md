# 🇮🇳 BharatBlog - Premium Indian Culture & Travel Blogging Platform

Welcome to **BharatBlog**, a modern, feature-rich, single-page React blogging platform dedicated to inspiring stories of India's culture, heritage, destinations, and progress. 

Redesigned with a premium terracotta, warm off-white, and cream aesthetic, BharatBlog features a responsive three-column dashboard layout on desktop, custom vector line art, and advanced interactivity (theme selector, language selector, bookmarks filter, featured carousel, category tabs, and post sorting).

---

## 🎨 Design & Aesthetics

BharatBlog focuses on premium visuals and micro-interactions:
- **Warm Terracotta & Sand Color Palette**: The default Light Mode uses warm cream, sand, and deep terracotta tones to invoke a premium, culturally rich atmosphere.
- **Sleek Dark Mode**: Toggles seamlessly between Light Mode and a deep slate-gray Dark Mode.
- **Custom Visual Accents**: Integrated SVG line art sketches—such as the Taj Mahal decoration card, the Lotus logo, and background watermarks—enrich the visual experience.
- **Dynamic Micro-animations**: Buttons, cards, modals, and input fields feature smooth HSL-tailored transitions, hover animations, and ripple effects.

---

## ✨ Features

- 📂 **Three-Column Dashboard Layout**: 
  - **Left Sidebar**: Sidebar navigation menu containing active-state links (Home, Categories, Authors, Trending, Bookmarks), a quick-action "Write" button, and static sections for "About Us" and "Contact Us". Includes an "Incredible India" social media widget.
  - **Center Feed**: Home page carousel banner followed by a vertical feed of the latest posts (rendered using a grid of cards).
  - **Right Widgets**: A popular categories listing showing the number of posts in each category, Rabindranath Tagore's "Quote of the Day" with a custom lotus watermark, and a "Subscribe to Newsletter" widget.
- Carousel **Featured Post Banner**: An interactive auto-rotating slideshow banner at the top of the feed showcasing featured articles, complete with manual indicator-dot controls.
- 🌐 **Header Toolbar**: 
  - **Language Selector**: English (EN) and Hindi (HI) switcher mock.
  - **Notifications Bell**: Dropdown with recent logs of activities and site updates.
  - **Global Search**: Search bar directly matching titles, excerpts, authors, or body content.
- 🔖 **Bookmarks Management**: Toggle bookmark/like status on cards. The "Bookmarks" tab filters the feed to display only bookmarked articles.
- 🔥 **Trending Sorting**: Automatically sorts and lists posts by popularity (likes count) in descending order.
- 👥 **Authors Directory**: Visual card deck showing all authors on the platform and how many posts they have written, allowing filtering by writer.
- 📝 **Create Post Engine**: A pop-up publication modal with form validations to publish custom posts complete with Indian-themed cover presets, author info, and automatic read-time calculations.
- 💬 **Discussion & Comments System**: Interactive comment threads allowing readers to post names/content, featuring dynamic avatars and comment deletion.
- 📬 **Newsletter Subscription Widget**: Fully functional subscription form with email validation, send animations, and Taj Mahal line sketch backdrop.
- 💾 **State Persistence**: Full state synchronization using `localStorage` (v3 database migration) to ensure articles, comments, bookmarks, and theme states survive page reloads.
- 🔔 **Sleek Toast Alerts**: Custom non-blocking notifications confirming publishing, bookmarking, deleting, and link-sharing actions.

---

## 🛠️ Tech Stack & Dependencies

- **Frontend Core**: React 19, JavaScript (ES6+), HTML5, CSS3 (Vanilla Custom Layouts & Variables)
- **Bundler & Tooling**: Vite 8, Rolldown / ESBuild
- **Icons**: `lucide-react` (SVG icons)
- **Deployment-Ready**: Production-optimized build setup

---

## 📐 Project Architecture

The codebase follows clean React architecture principles:

```
Simple Blog UI (ReactJS)/
├── index.html              # Entry HTML template with viewport & Google Fonts setup
├── vite.config.js          # Vite and React plugin build configuration
├── package.json            # Scripts and dependencies (React 19, Vite 8, Lucide React)
├── eslint.config.js        # ESLint configuration rules
├── public/                 # Static assets (favicon.svg, icons.svg)
└── src/
    ├── main.jsx            # Render mount point inside React StrictMode
    ├── App.jsx             # Central State Hub: localStorage sync, handlers, layout structure
    ├── index.css           # Design System: variables, grids, animations, widgets, dark mode
    ├── App.css             # Supplementary component styles
    └── components/
        ├── BlogList.jsx    # Grid component mapping filtered articles
        ├── BlogCard.jsx    # Preview card with metadata (calendar, clock, category color tags)
        ├── BlogDetail.jsx  # Detail view: read mode, actions, and comments discussions
        ├── NewPostModal.jsx# Modal dialog with validation & cover preset controls
        └── Toast.jsx       # Animated floating notifications
```

### Data Flow Diagram

```
       [ App.jsx ] <--- (State: blogs, likedBlogs, theme, language, tab, category, search)
        │    │    │
        │    │    └───> [ Toast.jsx ] (Displays status notifications)
        │    │
        │    ├───> [ BlogDetail.jsx ] (Read mode, Comments, Like toggle, Link share)
        │    │
        │    ├───> [ NewPostModal.jsx ] (Form validator, image presets, save handler)
        │    │
        │    └───> [ BlogList.jsx ]
        │               │
        │               └───> [ BlogCard.jsx ] (Preview card grid, bookmark/delete triggers)
```

---

## 🚀 Getting Started

To get a local copy of this project running, follow these steps:

### 1. Prerequisites
Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed on your system.

### 2. Installation
Navigate into the project directory:
```bash
cd "Simple Blog UI (ReactJS)"
```

Install the dependencies:
```bash
npm install
```

### 3. Available Scripts
In the project directory, you can run:

#### Run the Development Server
Launch the local Vite server:
```bash
npm run dev
```
Open your browser and navigate to the local address displayed in the terminal (typically `http://localhost:5173`).

#### Build for Production
Generate a production-ready optimized build:
```bash
npm run build
```
The build artifacts will be generated in the `dist/` directory.

#### Preview the Build
Start a local web server to preview the production build:
```bash
npm run preview
```

#### Lint the Project
Check the codebase for code quality and lint errors:
```bash
npm run lint
```

---

## 🔮 Future Roadmap

- ✍️ **Rich Markdown Editor**: Integrate a WYSIWYG markdown editor for writing richer article bodies.
- 🏷️ **Multi-Tag Support**: Allow blog posts to have multiple keyword tags.
- 📂 **Cloud Backend & Database**: Migrate state management to a RESTful Node.js/Express API backed by PostgreSQL or MongoDB.
- 🔐 **Author Authentication**: Implement JWT session tokens or OAuth auth workflows to restrict creating/deleting privileges to logged-in authors.
- 🖼️ **Image Uploads**: Integrate cloud storage (like Cloudinary or AWS S3) for custom cover image uploads.
