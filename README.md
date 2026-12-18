# VYRON — Personal Developer Portfolio

**Aashish Pandey** · *Aspiring Software Developer | Java Programmer | Web Development Enthusiast*  
Indore Institute of Science and Technology

A futuristic **black & neon purple** personal developer portfolio built with clean, beginner-friendly **HTML5, CSS3, and vanilla JavaScript**.

Designed as a flagship GitHub project that prioritizes readable source code, smooth interactions, full mobile responsiveness, and a clear roadmap to evolve into a full-stack **React.js + Java Spring Boot + MySQL** platform.

- **GitHub:** [github.com/Aashish-Code20](https://github.com/Aashish-Code20)
- **LinkedIn:** [linkedin.com/in/aashish-pandey-b35ba6385](https://www.linkedin.com/in/aashish-pandey-b35ba6385/)

---

## Live Preview & Screenshots

> Add your GitHub Pages live link and fresh screenshots after publishing.

- **Live Demo:** `https://Aashish-Code20.github.io/VYRON/` *(update after deploying)*
- **Screenshots:**
  - `docs/screenshot-desktop.png` *(placeholder — capture after customizing)*
  - `docs/screenshot-mobile.png` *(placeholder — capture after customizing)*

---

## Design System

| Role | Value |
| --- | --- |
| Primary Background | `#08060D` |
| Secondary Background | `#100B18` |
| Neon Purple Accent | `#A855F7` |
| Bright Purple Accent | `#C084FC` |
| Primary Text | `#FFFFFF` |
| Muted Text | `#A1A1AA` |

Also includes a full **Light Mode** toggle persisted in `localStorage`.

---

## Features Implemented (Phase 1)

- Animated minimal loading screen
- Glassmorphism fixed navigation with scroll-aware backdrop & active section highlighting
- Responsive mobile slide-out navigation drawer with Escape-key support
- Top scroll progress indicator bar
- Hero typing animation (respects `prefers-reduced-motion`)
- Dark / Light theme toggle persisted in `localStorage`
- Interactive cursor-following spotlight hover glow on cards
- Dynamic **Technical Skills** section with category filters and separate **Upcoming Roadmap** (zero invented percentages)
- Interactive **Projects** showcase with 4 clearly marked placeholder entries, category filters, and preview modal
- Vertical **Education** timeline with editable placeholders
- Honest **Achievements** slots (zero invented awards or certifications)
- **Resume** section with document preview placeholder, file guide modal, and starter downloadable PDF
- **Contact** form with frontend validation, accessible feedback, copy-email button, and transparent JSON payload preview ready for Spring Boot
- Smooth scroll reveals and floating Back-to-Top button

---

## Technology Stack

### Current (Phase 1 — Frontend Foundation)
- **HTML5** (semantic markup, accessible landmarks)
- **CSS3** (Custom Properties, Flexbox, Grid, glassmorphism, fluid typography, media queries)
- **JavaScript (ES6+)** (vanilla DOM manipulation, `IntersectionObserver`, `localStorage`, client-side validation)

### Planned Future Phases
- **Frontend:** React.js (introduced once vanilla fundamentals are mastered)
- **Backend:** Java + Spring Boot (REST APIs)
- **Database:** MySQL

---

## Project Structure

```text
VYRON/
├── index.html                  # Main semantic HTML structure
├── css/
│   ├── style.css               # Design tokens, dark/light themes, layout, animations
│   └── responsive.css          # Tablet & mobile breakpoints (<= 1024px, 768px, 480px)
├── js/
│   └── script.js               # Editable data arrays & all interactive logic
├── assets/
│   ├── images/                 # Profile visual & project thumbnails
│   └── icons/                  # VYRON SVG favicon
├── resume/
│   └── VYRON-Resume.pdf        # Starter placeholder PDF (replace with yours)
├── .gitignore
└── README.md
```

---

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/Aashish-Code20/VYRON.git
   cd VYRON
   ```
2. Open `index.html` directly in your browser — **no build step or package manager required**.
   - Alternatively, use the **Live Server** extension in VS Code or a quick local server:
     ```bash
     python -m http.server 8080
     ```
     Then open `http://localhost:8080`.

---

## How to Edit Your Personal Info in VS Code

Most personal details are centralized in **one beginner-friendly block** called `PERSONAL_INFO` at the top of `js/script.js`:

| What to Change | Where to Edit |
| --- | --- |
| Name, title, institution, GitHub, LinkedIn, email, bio | `PERSONAL_INFO` at the top of `js/script.js` |
| Typing phrases under your name | `TYPING_PHRASES` in `js/script.js` |
| Active & upcoming technical skills | `SKILLS_DATA` in `js/script.js` |
| Projects (change `placeholder: false` when adding real repos) | `PROJECTS_DATA` in `js/script.js` |
| Degree, branch, academic years, school | `#education` section in `index.html` |
| Certifications & coding achievements | `#achievements` section in `index.html` |
| Profile photo | Replace `assets/images/profile-placeholder.jpg` |
| Resume PDF | Replace `resume/VYRON-Resume.pdf` |

### Remaining Placeholders Checklist

- [ ] Replace `hello@vyron.dev` in `PERSONAL_INFO.email` inside `js/script.js` (and `index.html` if desired)
- [ ] Replace `assets/images/profile-placeholder.jpg` with your photo
- [ ] Replace placeholder degree/years and school inside `#education` in `index.html`
- [ ] Replace sample entries in `PROJECTS_DATA` inside `js/script.js` as you build real projects
- [ ] Add verified achievements as you earn them inside `#achievements`
- [ ] Replace `resume/VYRON-Resume.pdf` with your actual resume PDF

---

## Future Full-Stack Architecture

In Phase 1, the site is purely static HTML, CSS, and JavaScript. No backend exists yet, so contact submissions are validated locally and **not** sent or stored.

When ready to upgrade to a full-stack architecture:

```text
[ Browser: HTML/CSS/JS or React.js ]
            │
            │  HTTP / JSON (fetch API)
            ▼
[ Backend: Java + Spring Boot REST API ]
            │
            │  Spring Data JPA / JDBC
            ▼
[ Database: MySQL ]
```

### Planned REST Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/contact` | Validate and store contact form submissions in MySQL |
| `GET` | `/api/projects` | Fetch projects dynamically for the portfolio grid |
| `POST` / `PUT` / `DELETE` | `/api/projects/{id}` | Manage projects from a future authenticated admin dashboard |
| `GET` | `/api/skills` | Fetch active and upcoming skills dynamically |

### Planned MySQL Tables
- `contact_messages` (`id`, `name`, `email`, `subject`, `message`, `created_at`)
- `projects` (`id`, `title`, `type`, `description`, `image_url`, `github_url`, `live_url`, `tech_stack`, `is_featured`)
- `skills` (`id`, `name`, `category`, `status`, `stage`, `description`)

---

## GitHub Pages Deployment

1. Push the `VYRON` folder to a public GitHub repository named `VYRON` (or `Aashish-Code20.github.io`).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, select:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
4. Click **Save** and wait ~1–2 minutes for GitHub Pages to publish your live URL.

---

## Roadmap

- [x] **Phase 1:** Futuristic responsive portfolio in pure HTML5, CSS3 & vanilla JavaScript
- [ ] **Phase 2:** Customize personal bio, real projects, achievements, and resume PDF
- [ ] **Phase 3:** Migrate frontend UI into reusable React.js components
- [ ] **Phase 4:** Build Java Spring Boot REST API + MySQL persistence & contact form storage
- [ ] **Phase 5:** Add protected Admin Dashboard for managing projects and skills dynamically

---

*Built cleanly for learning, clarity, and showcase readiness.*
