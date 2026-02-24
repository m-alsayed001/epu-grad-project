# EPU Web Platform & Digital Services Ecosystem

A modern, bilingual (English / Arabic) university web platform for **Ebla Private University**, built with React, TypeScript, and Tailwind CSS.

## Features

- **Landing Page** – Hero, services grid, news section, quick access, footer
- **Smart Assistant** – AI-style dashboard with tool switching (Graduation Project, Subjects Selection, Knowledge Retrieval) and chat UI
- **Research Platform** – Research management, file upload (PDF/Word), status timeline, evaluation panel, public showcase
- **Bilingual** – EN | AR with RTL support (Cairo/Tajawal for Arabic, Inter for English)
- **Light/Dark mode** – Theme toggle with persistence
- **Responsive** – Desktop-first, works on mobile
- **Toasts, empty states, loading** – UX polish

## Tech Stack

- React 18 + TypeScript
- Vite 7
- React Router 7
- Tailwind CSS 4
- react-hot-toast

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project structure

- `src/contexts/` – Language (i18n) and Theme (light/dark)
- `src/components/Layout/` – Header, Footer, Layout
- `src/components/ui/` – LanguageToggle, ThemeToggle, Skeleton, EmptyState
- `src/pages/Landing/` – Hero, Services, News, QuickAccess
- `src/pages/SmartAssistant/` – Sidebar, ChatArea
- `src/pages/Research/` – Management, FileUpload, StatusTracker, EvaluationPanel, PublicShowcase
- `src/pages/Login/` – Login page

---

© Ebla Private University
