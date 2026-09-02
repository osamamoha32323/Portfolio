<div align="center">

# 👨‍💻 Osama Mohamed — Developer Portfolio & Systems Showcase

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<p align="center">
  <strong>A high-performance, bilingual, responsive personal portfolio & engineering showcase built with React 19, Vite, and Supabase.</strong>
</p>

<p align="center">
  <a href="https://portfolio-osamamohamed.vercel.app">🌐 <strong>Live Portfolio</strong></a> •
  <a href="https://github.com/osamamoha32323/Portfolio/issues">🐛 Report Bug</a> •
  <a href="https://github.com/osamamoha32323/Portfolio/pulls">💡 Request Feature</a>
</p>

---

![Osama Mohamed Portfolio Banner](./public/images/linkedin-banner.png)

</div>

<br />

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [Project Structure](#-project-structure)
- [Live Demo & Showcase](#-live-demo--showcase)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Security & Best Practices](#-security--best-practices)
- [Developer & Contact](#-developer--contact)
- [License](#-license)

---

## 🚀 Overview

This repository contains the full source code for the personal portfolio and digital engineering showcase of **Osama Mohamed Zaitoun** — Full Stack Web Developer & Cybersecurity Engineer.

The application is engineered to highlight real-world production projects (including commercial systems such as [Ryan Trading](https://github.com/osamamoha32323/Ryan-trading-)), technical skills, certifications, and end-to-end case studies with full bilingual (English & Arabic) accessibility.

---

## 🌟 Key Features

- 🌓 **Dark & Light Mode**: Seamless theme switching with persistent user preference storage.
- 🌍 **Full Bilingual Support (EN / AR)**: Instant zero-refresh language switching with complete RTL layout support for Arabic and LTR for English.
- 💼 **Deep-Dive Case Studies**: Dedicated project case study pages detailing architecture, problems solved, role, database design, APIs, performance metrics, and security mechanisms.
- ⚡ **Lightning Fast (Vite + React 19)**: Built with modern tooling, sub-second HMR in development, and optimized bundle chunks in production.
- 🛡️ **Cybersecurity-First Design**: Implements OWASP best practices, sanitization, zero hardcoded secrets, and secure form handlers.
- 🗄️ **Supabase Real-Time Integration**: Dynamic portfolio data retrieval and contact submission management via Supabase backend.
- 📱 **Fully Responsive Layout**: Crafted with modern CSS Grid, Flexbox, glassmorphic UI cards, and smooth micro-animations across Mobile, Tablet, and Desktop.
- 📄 **Interactive CV / Resume**: Built-in printable web resume with direct PDF download integration.

---

## 🛠️ Architecture & Tech Stack

```mermaid
graph TD
    A[Client Browser] -->|HTTP / SPA Navigation| B[React 19 Frontend - Vite]
    B -->|Bilingual & Theme State| C[Context API Provider]
    B -->|Dynamic Content & Forms| D[Supabase Backend]
    D -->|PostgreSQL DB| E[(Relational Data Store)]
    B -->|Deployment & CDN Edge| F[Vercel Cloud Platform]
```

### 💻 Frontend & Styling
- **Core Framework**: [React 19](https://react.dev/)
- **Bundler & Tooling**: [Vite 8](https://vitejs.dev/) + [Oxlint](https://oxc.rs/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS3 (Custom Design System, CSS Variables, Glassmorphism, Responsive Breakpoints)

### 🗄️ Backend & Services
- **Database / BaaS**: [Supabase](https://supabase.com/) (`@supabase/supabase-js`)
- **Database Engine**: PostgreSQL
- **Hosting & CI/CD**: [Vercel](https://vercel.com/) with SPA rewrite rules (`vercel.json`)

---

## 🏗️ Project Structure

```bash
Portfolio/
├── public/
│   ├── images/                 # Project assets, certificates & profile banners
│   │   ├── cert-cisco-networking.png
│   │   ├── cert-python-aastmt.png
│   │   ├── linkedin-banner.png
│   │   └── osama-suit.png
│   ├── favicon.svg             # Website favicon
│   ├── resume.html             # Printable HTML resume
│   ├── resume.pdf              # Downloadable PDF CV
│   ├── robots.txt              # SEO crawler directives
│   └── sitemap.xml             # Search engine sitemap
├── src/
│   ├── assets/                 # SVGs and static imports
│   ├── components/             # Reusable UI Components
│   │   ├── About.jsx           # Bio, stats, and engineering background
│   │   ├── Certificates.jsx    # Cisco & Python accredited certifications
│   │   ├── Contact.jsx         # Contact form & social channels
│   │   ├── Experience.jsx      # Career timeline & work experience
│   │   ├── Footer.jsx          # Copyright, navigation, and badges
│   │   ├── Hero.jsx            # Banner cover, avatar, and call-to-actions
│   │   ├── Navbar.jsx          # Responsive sticky nav with theme/lang toggles
│   │   ├── ProcessWorkflow.jsx # Software development lifecycle visualizer
│   │   ├── Projects.jsx        # Project gallery with filtering & live links
│   │   └── TechStackView.jsx   # Categorized tech stack & skill bars
│   ├── context/                # React Context Providers
│   │   ├── LanguageContext.jsx # EN/AR localization provider
│   │   ├── PortfolioDataContext.jsx # Data state & Supabase sync
│   │   └── ThemeContext.jsx    # Dark/Light mode state
│   ├── data/                   # Fallback data & localization dictionaries
│   │   ├── portfolioData.js    # Comprehensive portfolio content & case studies
│   │   └── translations.js     # English & Arabic dictionary strings
│   ├── lib/
│   │   └── supabaseClient.js   # Supabase client initializer
│   ├── pages/                  # Page Views
│   │   ├── AdminPage.jsx       # Admin management interface
│   │   └── CaseStudyPage.jsx   # Detailed architecture & deep-dive view
│   ├── App.css                 # Component layout styles
│   ├── App.jsx                 # Root router & component layout
│   ├── index.css               # Design system tokens, themes, and reset
│   └── main.jsx                # Application bootstrap entry
├── .env.example                # Safe environment variable template
├── .gitignore                  # Git ignore rules for node_modules, dist, env
├── index.html                  # HTML template with SEO meta tags & fonts
├── LICENSE                     # MIT Open Source License
├── package.json                # Dependencies and build scripts
├── vercel.json                 # Vercel deployment routing rules
└── vite.config.js              # Vite configuration
```

---

## 🌐 Live Demo & Showcase

- 🔗 **Live Website**: [portfolio-osamamohamed.vercel.app](https://portfolio-osamamohamed.vercel.app)
- 💼 **Featured Production Project**: [Ryan Trading Portal Repository](https://github.com/osamamoha32323/Ryan-trading-)

---

## 🚀 Getting Started

Follow these steps to set up the project locally on your development machine.

### 1. Prerequisites

Make sure you have Node.js (v18.0.0 or higher) and npm installed:

```bash
node -v
npm -v
```

### 2. Clone the Repository

```bash
git clone https://github.com/osamamoha32323/Portfolio.git
cd Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Fill in your Supabase project credentials in `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 5. Run Locally

Start the Vite development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

### 6. Build for Production

```bash
npm run build
```

The optimized static production files will be output to the `dist/` directory.

---

## 🔒 Security & Best Practices

- **Zero Hardcoded Secrets**: All backend API tokens are stored via environment variables. Private service keys are never exposed on the client.
- **Git Hygiene**: `.env`, `.env.local`, and sensitive build caches are strictly ignored via `.gitignore`.
- **Form Sanitization**: All contact and query input fields are validated and sanitized prior to transmission.
- **Content Security**: Clean semantic HTML structure with HTTPS-only resource loading.

---

## 👨‍💻 Developer & Contact

**Osama Mohamed Zaitoun**  
*Full Stack Web Developer & Cybersecurity Engineer*

- 📧 **Email**: [osama.mohamedr3d33@gmail.com](mailto:osama.mohamedr3d33@gmail.com)
- 🐙 **GitHub**: [@osamamoha32323](https://github.com/osamamoha32323)
- 💼 **LinkedIn**: [Osama Mohamed](https://linkedin.com/in/osamamohamed)
- 📱 **WhatsApp**: [+20 1556701167](https://wa.me/201556701167)
- 🌍 **Location**: Egypt 🇪🇬

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — see the LICENSE file for details.
