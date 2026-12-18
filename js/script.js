/* =====================================================================
   VYRON — Main JavaScript File (Vanilla ES6+)
   Clean, readable, beginner-friendly interactive logic.
   Zero frameworks or external dependencies required.
   ===================================================================== */

'use strict';

/* ---------------------------------------------------------------------
   1. YOUR PERSONAL INFORMATION (Edit Here in VS Code!)
   Changing a value below updates your name, links, email, and
   institution across the entire website automatically.
   --------------------------------------------------------------------- */
const PERSONAL_INFO = {
  name: 'Aashish Pandey',
  brand: 'VYRON',
  title: 'Aspiring Software Developer | Java Programmer | Web Development Enthusiast',
  institution: 'Indore Institute of Science and Technology',
  githubUsername: 'Aashish-Code20',
  githubUrl: 'https://github.com/Aashish-Code20',
  linkedinUrl: 'https://www.linkedin.com/in/aashish-pandey-b35ba6385/',
  // Placeholder email — replace with your real email when you are ready
  email: 'hello@vyron.dev',
  bio: 'Aspiring Software Developer, Java Programmer & Web Development Enthusiast at Indore Institute of Science and Technology — currently building strong fundamentals in Core Java, HTML, and CSS on a focused path toward JavaScript, React.js, Spring Boot, and MySQL.',
};

/* ---------------------------------------------------------------------
   2. EDITABLE PORTFOLIO DATA
   Update these arrays to customize your typing text, skills, and projects
   without touching the HTML structure.
   --------------------------------------------------------------------- */
const TYPING_PHRASES = [
  'Aspiring Software Developer',
  'Java Programmer',
  'Web Development Enthusiast',
  'Core Java, HTML & CSS Learner',
];

/**
 * Technical Skills
 * - status: 'active'   -> Currently learning / working with
 * - status: 'upcoming' -> Planned on the learning roadmap
 * Note: No invented proficiency percentages are used.
 */
const SKILLS_DATA = [
  {
    name: 'Java',
    mark: 'JV',
    category: 'programming',
    categoryLabel: 'Programming',
    status: 'active',
    stage: 'Learning Basics',
    description: 'Building a strong foundation in Core Java syntax, OOP concepts, control flow, and clean problem solving.',
  },
  {
    name: 'HTML5',
    mark: 'H5',
    category: 'frontend',
    categoryLabel: 'Frontend',
    status: 'active',
    stage: 'Learning & Building',
    description: 'Writing semantic, accessible document structures using landmarks, forms, and SEO-friendly markup.',
  },
  {
    name: 'CSS3',
    mark: 'C3',
    category: 'frontend',
    categoryLabel: 'Frontend',
    status: 'active',
    stage: 'Learning & Building',
    description: 'Designing responsive layouts with Flexbox, Grid, custom properties, media queries, and glassmorphism.',
  },
  {
    name: 'JavaScript',
    mark: 'JS',
    category: 'programming',
    categoryLabel: 'Programming',
    status: 'active',
    stage: 'Starting Foundations',
    description: 'Exploring DOM manipulation, events, validation, and interactive browser behavior using vanilla ES6+.',
  },
  {
    name: 'React.js',
    mark: 'RE',
    category: 'frontend',
    categoryLabel: 'Frontend',
    status: 'upcoming',
    stage: 'Upcoming Skill',
    description: 'Planned next frontend step for building reusable UI components, state management, and modern SPAs.',
  },
  {
    name: 'MySQL',
    mark: 'DB',
    category: 'database',
    categoryLabel: 'Database',
    status: 'upcoming',
    stage: 'Upcoming Skill',
    description: 'Planned relational database for storing portfolio projects, skills, and future contact submissions.',
  },
];

/**
 * Sample Placeholder Projects
 * Clearly labeled as placeholders so visitors know they are sample entries.
 * Replace image paths, descriptions, and URLs with your real projects anytime.
 */
const PROJECTS_DATA = [
  {
    id: 'taskflow',
    title: 'TaskFlow Manager',
    type: 'frontend',
    typeLabel: 'Frontend Concept',
    placeholder: true,
    image: 'assets/images/project-taskflow.jpg',
    imageAlt: 'Futuristic dark purple glassmorphism dashboard thumbnail for TaskFlow Manager placeholder project',
    description:
      'A sleek concept web app for organizing daily study goals, coding tasks, and learning milestones with a minimal dark glass interface.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: PERSONAL_INFO.githubUrl,
    highlights: [
      'Clean task cards with priority labels and simple status filtering',
      'Responsive CSS Grid layout built without external UI frameworks',
      'Planned future upgrade: persist tasks via Spring Boot REST API + MySQL',
    ],
  },
  {
    id: 'javabank',
    title: 'Java Core Bank CLI',
    type: 'java',
    typeLabel: 'Core Java Concept',
    placeholder: true,
    image: 'assets/images/project-javabank.jpg',
    imageAlt: '3D obsidian glass vault cubes thumbnail for Java Core Bank CLI placeholder project',
    description:
      'A console-based banking simulation concept designed to practice Core Java classes, encapsulation, loops, conditionals, and input validation.',
    stack: ['Core Java', 'OOP'],
    githubUrl: PERSONAL_INFO.githubUrl,
    highlights: [
      'Account creation, deposit, withdrawal, and balance summary workflows',
      'Clear separation between data model classes and menu logic',
      'Planned future upgrade: migrate business rules into a Spring Boot service',
    ],
  },
  {
    id: 'weatherpulse',
    title: 'Weather Pulse',
    type: 'frontend',
    typeLabel: 'Frontend Concept',
    placeholder: true,
    image: 'assets/images/project-weather.jpg',
    imageAlt: 'Sleek frosted glass weather orb dashboard thumbnail for Weather Pulse placeholder project',
    description:
      'A futuristic weather dashboard UI concept focused on atmospheric typography, responsive cards, and consuming public JSON weather APIs.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: PERSONAL_INFO.githubUrl,
    highlights: [
      'Mobile-first frosted glass cards with accessible contrast ratios',
      'Clean placeholder structure ready for async fetch() API integration',
      'Graceful loading, empty, and error UI state patterns',
    ],
  },
  {
    id: 'vyron-fullstack',
    title: 'VYRON Full-Stack API',
    type: 'fullstack',
    typeLabel: 'Planned Architecture',
    placeholder: true,
    image: 'assets/images/project-fullstack.jpg',
    imageAlt: 'Isometric layered purple glass server planes thumbnail for VYRON Full-Stack API planned project',
    description:
      'The planned backend evolution of this portfolio: a REST API powered by Java Spring Boot and MySQL for dynamic projects, skills, and messages.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'React.js'],
    githubUrl: PERSONAL_INFO.githubUrl,
    highlights: [
      'Planned endpoints: GET /api/projects, GET /api/skills, POST /api/contact',
      'Relational MySQL schema with clean entity separation',
      'Future React.js admin dashboard for updating portfolio content',
    ],
  },
];

/* ---------------------------------------------------------------------
   2. SMALL HELPER FUNCTIONS
   --------------------------------------------------------------------- */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

/* ---------------------------------------------------------------------
   3. LOADING SCREEN
   Hides quickly after page load so visitors never wait unnecessarily
   --------------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const hideLoader = () => {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 500);
  };

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 550);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 550), { once: true });
    // Safety fallback in case an external font takes too long
    setTimeout(hideLoader, 1600);
  }
}

/* ---------------------------------------------------------------------
   4. DARK / LIGHT THEME TOGGLE (Persisted in localStorage)
   --------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('vyron-theme', theme);
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#08060D' : '#FAF8FF');
    }
  };

  const savedTheme = localStorage.getItem('vyron-theme');
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
}

/* ---------------------------------------------------------------------
   5. NAVIGATION, SCROLL PROGRESS & BACK-TO-TOP
   --------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav__link, .mobile-nav__link');
  const sections = document.querySelectorAll('main section[id]');

  // Update header glass state, scroll bar width, and back-to-top visibility
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (header) header.classList.toggle('is-scrolled', scrollTop > 24);
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', scrollTop > 420);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Back-to-top click handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Highlight active navigation link while scrolling
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ---------------------------------------------------------------------
   6. MOBILE NAVIGATION DRAWER
   --------------------------------------------------------------------- */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-close');
  const backdrop = document.getElementById('mobile-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  if (!menuToggle || !mobileNav || !backdrop) return;

  const setOpen = (isOpen) => {
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.classList.toggle('is-open', isOpen);
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('no-scroll', isOpen);

    if (isOpen) {
      backdrop.hidden = false;
      requestAnimationFrame(() => backdrop.classList.add('is-open'));
    } else {
      backdrop.classList.remove('is-open');
      setTimeout(() => {
        if (!mobileNav.classList.contains('is-open')) backdrop.hidden = true;
      }, 300);
    }
  };

  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = mobileNav.classList.contains('is-open');
    setOpen(!isCurrentlyOpen);
  });

  if (mobileClose) mobileClose.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  mobileLinks.forEach((link) => link.addEventListener('click', () => setOpen(false)));

  // Close drawer with Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* ---------------------------------------------------------------------
   7. HERO TYPING ANIMATION
   --------------------------------------------------------------------- */
function initTypingAnimation() {
  const target = document.getElementById('typing-text');
  if (!target || TYPING_PHRASES.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    target.textContent = TYPING_PHRASES[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = TYPING_PHRASES[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentPhrase.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = currentPhrase.slice(0, charIndex);
    }

    let delay = isDeleting ? 38 : 70;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1900; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
      delay = 420;
    }

    setTimeout(tick, delay);
  };

  setTimeout(tick, 1800);
}

/* ---------------------------------------------------------------------
   8. RENDER SKILLS & FILTERING
   Keeps Active and Upcoming skills visually separated
   --------------------------------------------------------------------- */
function createSkillCard(skill) {
  const isUpcoming = skill.status === 'upcoming';
  const article = document.createElement('article');
  article.className = `skill-card spotlight-card${isUpcoming ? ' skill-card--upcoming' : ''}`;

  article.innerHTML = `
    <div class="skill-card__top">
      <div class="skill-card__mark" aria-hidden="true">${escapeHtml(skill.mark)}</div>
      <span class="badge ${isUpcoming ? 'badge--placeholder' : 'badge--muted'}">
        ${isUpcoming ? 'Upcoming' : 'Active'}
      </span>
    </div>
    <div>
      <h4 class="skill-card__name">${escapeHtml(skill.name)}</h4>
      <p class="skill-card__category">${escapeHtml(skill.categoryLabel)}</p>
    </div>
    <p class="skill-card__desc">${escapeHtml(skill.description)}</p>
    <div class="skill-card__footer">
      <span>${escapeHtml(skill.stage)}</span>
      <span aria-hidden="true">${isUpcoming ? 'Roadmap' : 'Phase 01'}</span>
    </div>
  `;

  return article;
}

function initSkills() {
  const activeGroup = document.getElementById('active-skills-group');
  const upcomingGroup = document.getElementById('upcoming-skills-group');
  const activeGrid = document.getElementById('active-skills-grid');
  const upcomingGrid = document.getElementById('upcoming-skills-grid');
  const activeCount = document.getElementById('active-skills-count');
  const upcomingCount = document.getElementById('upcoming-skills-count');
  const filterBtns = document.querySelectorAll('[data-skill-filter]');

  if (!activeGrid || !upcomingGrid) return;

  const renderSkills = (filter) => {
    const filtered =
      filter === 'all' ? SKILLS_DATA : SKILLS_DATA.filter((skill) => skill.category === filter);

    const activeItems = filtered.filter((skill) => skill.status === 'active');
    const upcomingItems = filtered.filter((skill) => skill.status === 'upcoming');

    activeGrid.innerHTML = '';
    upcomingGrid.innerHTML = '';

    activeItems.forEach((skill) => activeGrid.appendChild(createSkillCard(skill)));
    upcomingItems.forEach((skill) => upcomingGrid.appendChild(createSkillCard(skill)));

    if (activeGroup) activeGroup.hidden = activeItems.length === 0;
    if (upcomingGroup) upcomingGroup.hidden = upcomingItems.length === 0;

    if (activeCount) {
      activeCount.textContent = `${activeItems.length} ${activeItems.length === 1 ? 'skill' : 'skills'}`;
    }
    if (upcomingCount) {
      upcomingCount.textContent = `${upcomingItems.length} ${upcomingItems.length === 1 ? 'skill' : 'skills'}`;
    }

    attachSpotlightListeners();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderSkills(btn.dataset.skillFilter);
    });
  });

  renderSkills('all');
}

/* ---------------------------------------------------------------------
   9. RENDER PROJECTS, FILTERING & DETAIL MODAL
   --------------------------------------------------------------------- */
function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card spotlight-card';

  const stackMarkup = project.stack
    .map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`)
    .join('');

  article.innerHTML = `
    <div class="project-card__media">
      <img
        src="${escapeHtml(project.image)}"
        alt="${escapeHtml(project.imageAlt)}"
        class="project-card__img"
        loading="lazy"
        width="800"
        height="450"
      />
      ${project.placeholder ? '<span class="badge project-card__badge">Placeholder</span>' : ''}
    </div>
    <div class="project-card__body">
      <div class="project-card__meta">
        <span class="project-card__type">${escapeHtml(project.typeLabel)}</span>
      </div>
      <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
      <p class="project-card__desc">${escapeHtml(project.description)}</p>
      <div class="tag-list">${stackMarkup}</div>
      <div class="project-card__actions">
        <button type="button" class="btn btn--primary btn--sm" data-project-preview="${escapeHtml(project.id)}">
          <span>Live Demo / Details</span>
        </button>
        <a
          href="${escapeHtml(project.githubUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--secondary btn--sm"
        >
          <span>${project.placeholder ? 'GitHub Profile' : 'GitHub Repo'}</span>
        </a>
      </div>
    </div>
  `;

  return article;
}

function initProjects() {
  const grid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('[data-project-filter]');
  if (!grid) return;

  const renderProjects = (filter) => {
    const filtered =
      filter === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter((item) => item.type === filter);

    grid.innerHTML = '';
    filtered.forEach((project) => grid.appendChild(createProjectCard(project)));

    grid.querySelectorAll('[data-project-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const project = PROJECTS_DATA.find((item) => item.id === btn.dataset.projectPreview);
        if (project) openProjectModal(project);
      });
    });

    attachSpotlightListeners();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.projectFilter);
    });
  });

  renderProjects('all');
}

/* ---------------------------------------------------------------------
   10. ACCESSIBLE MODAL (Project Details & Resume Guide)
   --------------------------------------------------------------------- */
function openModal(htmlContent) {
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body) return;

  body.innerHTML = htmlContent;
  modal.hidden = false;
  document.body.classList.add('no-scroll');

  const closeBtn = modal.querySelector('.modal__close');
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
}

function openProjectModal(project) {
  const stackMarkup = project.stack
    .map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`)
    .join('');
  const highlightsMarkup = project.highlights
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join('');

  openModal(`
    <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" class="modal__img" />
    <span class="badge badge--placeholder">Sample Placeholder Entry</span>
    <h3 id="modal-title" class="modal__title">${escapeHtml(project.title)}</h3>
    <p class="modal__desc">${escapeHtml(project.description)}</p>
    <p class="modal__subtitle">Planned Technology Stack</p>
    <div class="tag-list" style="margin-bottom: 20px;">${stackMarkup}</div>
    <p class="modal__subtitle">Key Highlights</p>
    <ul class="modal__list">${highlightsMarkup}</ul>
    <p class="modal__desc" style="font-size: 0.86rem; margin-bottom: 0;">
      Note: This project is currently a placeholder showcase entry. Update <code>PROJECTS_DATA</code> inside <code>js/script.js</code> with your live URL and GitHub repository once built.
    </p>
    <div class="modal__actions">
      <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
        ${project.placeholder ? 'Visit GitHub Profile' : 'Open GitHub Repository'}
      </a>
      <button type="button" class="btn btn--secondary btn--sm" data-close-modal>Close Preview</button>
    </div>
  `);
}

function initModal() {
  const modal = document.getElementById('modal');
  const resumeGuideBtn = document.getElementById('preview-resume-btn');
  if (!modal) return;

  // Delegate close button & backdrop clicks
  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close-modal]')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });

  if (resumeGuideBtn) {
    resumeGuideBtn.addEventListener('click', () => {
      openModal(`
        <span class="badge badge--placeholder">Resume Setup Guide</span>
        <h3 id="modal-title" class="modal__title">How to Add Your Real Resume</h3>
        <p class="modal__desc">
          A valid placeholder PDF is already saved so the Download button works smoothly during testing. Follow these steps to replace it with your own resume:
        </p>
        <ul class="modal__list">
          <li>Export your updated resume as a PDF file.</li>
          <li>Rename the file to <code>VYRON-Resume.pdf</code>.</li>
          <li>Replace <code>resume/VYRON-Resume.pdf</code> inside the project folder.</li>
          <li>No HTML, CSS, or JavaScript edits are required.</li>
        </ul>
        <div class="modal__actions">
          <a href="resume/VYRON-Resume.pdf" download="VYRON-Resume.pdf" class="btn btn--primary btn--sm">Download Starter PDF</a>
          <button type="button" class="btn btn--secondary btn--sm" data-close-modal>Close Guide</button>
        </div>
      `);
    });
  }
}

/* ---------------------------------------------------------------------
   11. CARD SPOTLIGHT HOVER EFFECT
   Updates CSS variables --mouse-x and --mouse-y on hover
   --------------------------------------------------------------------- */
function attachSpotlightListeners() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    if (card.dataset.spotlightReady === 'true') return;
    card.dataset.spotlightReady = 'true';

    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ---------------------------------------------------------------------
   12. SCROLL REVEAL ANIMATION
   --------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (elements.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------------
   13. CONTACT FORM VALIDATION & COPY EMAIL
   Structured for future Java Spring Boot REST API integration:
   POST /api/contact  (JSON payload)
   --------------------------------------------------------------------- */
function initContact() {
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-text');

  // Copy placeholder email helper
  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  if (!form || !statusBox) return;

  const setFieldError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      setFieldError('contact-name', 'error-name', 'Please enter your name (at least 2 characters).');
      isValid = false;
    } else {
      setFieldError('contact-name', 'error-name', '');
    }

    if (!emailPattern.test(email)) {
      setFieldError('contact-email', 'error-email', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError('contact-email', 'error-email', '');
    }

    if (subject.length < 3) {
      setFieldError('contact-subject', 'error-subject', 'Please add a short subject (at least 3 characters).');
      isValid = false;
    } else {
      setFieldError('contact-subject', 'error-subject', '');
    }

    if (message.length < 10) {
      setFieldError('contact-message', 'error-message', 'Please write at least 10 characters in your message.');
      isValid = false;
    } else {
      setFieldError('contact-message', 'error-message', '');
    }

    if (!isValid) {
      statusBox.hidden = false;
      statusBox.className = 'form-status is-error';
      statusBox.textContent = 'Please fix the highlighted fields above and try again.';
      return;
    }

    // Prepare JSON payload ready for a future Java Spring Boot REST API
    const payload = {
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    /*
      FUTURE SPRING BOOT INTEGRATION EXAMPLE:
      fetch('https://your-backend-domain/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    */

    statusBox.hidden = false;
    statusBox.className = 'form-status';
    statusBox.innerHTML = `
      <strong>Validation passed!</strong> Because no backend server is connected in Phase 1, this message was <em>not sent or stored</em>. Below is the JSON payload ready for the future <code>POST /api/contact</code> Spring Boot endpoint:
      <pre>${escapeHtml(JSON.stringify(payload, null, 2))}</pre>
    `;
    showToast('Message validated locally (no backend connected yet).');
  });
}

/* ---------------------------------------------------------------------
   14. SYNC PERSONAL_INFO TO PAGE & SET CURRENT YEAR
   --------------------------------------------------------------------- */
function initPersonalInfo() {
  // Update text elements marked with data-profile="..."
  document.querySelectorAll('[data-profile]').forEach((el) => {
    const key = el.dataset.profile;
    if (PERSONAL_INFO[key]) {
      el.textContent = PERSONAL_INFO[key];
    }
  });

  // Update links marked with data-profile-link="..."
  document.querySelectorAll('[data-profile-link="github"]').forEach((link) => {
    link.setAttribute('href', PERSONAL_INFO.githubUrl);
    link.setAttribute('aria-label', `GitHub profile (@${PERSONAL_INFO.githubUsername})`);
  });

  document.querySelectorAll('[data-profile-link="linkedin"]').forEach((link) => {
    link.setAttribute('href', PERSONAL_INFO.linkedinUrl);
    link.setAttribute('aria-label', `LinkedIn profile of ${PERSONAL_INFO.name}`);
  });

  document.querySelectorAll('[data-profile-link="email"]').forEach((link) => {
    link.setAttribute('href', `mailto:${PERSONAL_INFO.email}`);
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initPersonalInfo();
  initLoader();
  initThemeToggle();
  initNavigation();
  initMobileMenu();
  initTypingAnimation();
  initSkills();
  initProjects();
  initModal();
  initScrollReveal();
  initContact();
  initFooterYear();
  attachSpotlightListeners();
});
