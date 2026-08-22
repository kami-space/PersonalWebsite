const profileData = {
  name: "Amitesh Kumar Singh",
  role: "Software Designer and Full Stack Engineer",
  headline:
    "An experienced problem solver who thinks creatively and builds production-ready systems.",
  location: "Stockholm, Sweden",
  currentCompany: "Alstom",
  github: "https://github.com/kami-space",
  linkedin: "https://www.linkedin.com/in/amitesh-singh-xeoncesta/",
  email: "singhamitesh04@gmail.com",
  summary:
    "Amitesh is a railway software engineer with proven experience across safety-critical onboard systems, software design, development, and verification. He has delivered EN 50128 and UNISIG-aligned implementations, led testing across unit/sub-system/system levels, and contributed as both a Scrum Master and project planner in multinational teams.",
  engineeringPhilosophy:
    "Design for reliability first, make decisions data-driven, and communicate systems clearly for product and engineering stakeholders.",
  timeline: [
    {
      title: "Software Engineer",
      company: "Alstom",
      period: "Jan 2023 - Present",
      location: "Stockholm, Sweden",
      responsibilities: [
        "Leads requirements engineering, software design and development for critical onboard modules.",
        "Owns unit and sub-system testing, documentation, verification, and validation workflows.",
        "Contributes to project management as Scrum Master and supports delivery planning.",
        "Supports CI and DevOps practices while mentoring team members and promoting continuous learning.",
      ],
      impact:
        "Consistently delivering high-quality software products in a safety- and quality-focused transportation domain.",
      tech: ["C++", "Python", "Requirements Engineering", "Verification & Validation", "Scrum", "CI/DevOps"],
    },
    {
      title: "Onboard Module Engineer",
      company: "Bombardier Transportation (now Alstom)",
      period: "Aug 2018 - Jan 2023",
      location: "Gurgaon, Haryana, India",
      responsibilities: [
        "Designed, implemented, and tested ERTMS/ETCS onboard modules under UNISIG and CENELEC EN 50128 SIL-4 standards.",
        "Developed SS026-compliant automatic train protection behaviors across operating levels and modes.",
        "Performed requirements engineering and software development of multiple ERTMS modules.",
        "Verified software designs and executed unit, sub-system, and system testing activities.",
        "Contributed under Bombardier-Quest Global strategic partnership while taking project management responsibilities.",
      ],
      impact:
        "Built deep expertise in safety-critical railway software, testing strategy, and standards-driven engineering delivery.",
      tech: ["ERTMS/ETCS", "UNISIG", "CENELEC EN 50128", "SIL-4", "SS026", "System Testing"],
    },
  ],
  awards: [
    "PM Scholarships",
    "Amul Vidyashree",
    "Chief of the Air Staffs Running Trophy",
    "Red Belt in Tae-kwon-Do",
  ],
  languagesSpoken: ["English", "Hindi", "Japanese", "Swedish", "Urdu"],
  repositories: [
    {
      name: "PersonalWebsite",
      description: "Personal recruiter-focused portfolio website.",
      problem: "Create a modern and premium personal brand site to present experience, projects, and skills clearly.",
      features: [
        "Responsive one-page layout",
        "Animated interactions and smooth section reveals",
        "Interactive project search and filtering",
        "Professional contact section with copy and email actions",
      ],
      architecture: "Vanilla HTML, CSS, and JavaScript with component-style dynamic section rendering.",
      technologies: ["JavaScript", "HTML", "CSS"],
      language: "JavaScript",
      stars: 0,
      forks: 0,
      updated: "2026-08-22",
      url: "https://github.com/kami-space/PersonalWebsite",
      demo: "",
      category: "Web Development",
    },
    {
      name: "Trading-Insights",
      description: "Professional desktop app for NSE option-chain analysis.",
      problem:
        "Option-chain interpretation is noisy for discretionary decision making without a structured analysis flow.",
      features: [
        "Live option-chain refresh and analytics panel",
        "PCR, Max Pain, VIX, OI/volume insights",
        "Rule-based trade setup scoring and lifecycle tracking",
        "SQLite snapshot persistence and journal support",
      ],
      architecture: "Python application with PyQt6 UI, analytics engine, external data source integration, and SQLite storage.",
      technologies: ["Python", "PyQt6", "PyQt6-Charts", "SQLite", "Requests"],
      language: "Python",
      stars: 0,
      forks: 0,
      updated: "2026-08-22",
      url: "https://github.com/kami-space/Trading-Insights",
      demo: "",
      category: "Desktop Analytics",
    },
    {
      name: "skills-copilot-codespaces-vscode",
      description: "GitHub Skills course repository for Copilot-assisted development practice.",
      problem: "Need a structured workflow to learn and demonstrate Copilot usage in coding tasks.",
      features: [
        "Hands-on JavaScript practice workflow",
        "Codespaces-based setup guidance",
        "Version-control driven learning steps",
      ],
      architecture: "Template/course-style repository for guided development in GitHub ecosystem.",
      technologies: ["C++", "JavaScript", "GitHub Codespaces", "GitHub Copilot"],
      language: "C++",
      stars: 0,
      forks: 0,
      updated: "2024-12-12",
      url: "https://github.com/kami-space/skills-copilot-codespaces-vscode",
      demo: "",
      category: "Developer Enablement",
    },
    {
      name: "kami-space",
      description: "GitHub profile configuration repository.",
      problem: "Need a concise public developer identity with contact and interest signals.",
      features: ["Profile-level introduction", "Interest and collaboration focus", "Public contact channel"],
      architecture: "Minimal profile README-driven repository.",
      technologies: ["Markdown", "GitHub Profile"],
      language: "Markdown",
      stars: 0,
      forks: 0,
      updated: "2024-12-10",
      url: "https://github.com/kami-space/kami-space",
      demo: "",
      category: "Profile",
    },
  ],
  techStack: {
    Programming: ["C++", "Python", "JavaScript"],
    Frontend: ["PyQt6", "PyQt6-Charts", "HTML", "CSS"],
    Backend: ["Requirements Engineering", "Software Design & Development", "Data Processing Pipelines"],
    Databases: ["SQLite"],
    DevOps: ["CI/CD Support", "DevOps Practices", "Version Control (GitHub)"],
    Testing: ["Unit Testing", "Sub-system Testing", "System Testing", "Verification & Validation"],
    Leadership: ["Scrum Master", "Project Planning", "Mentoring"],
    "Railway & Safety Standards": ["ERTMS/ETCS", "UNISIG", "CENELEC EN 50128", "SIL-4", "SS026"],
    Tools: ["GitHub Copilot", "GitHub Codespaces", "AVR Studio", "Proteus", "Documentation Workflows"],
    "AI/ML Interests": ["Gen-AI (learning focus)", "Embedded AI/IoT Collaboration"],
  },
};

const stats = [
  { label: "Industry Experience", value: `${new Date().getFullYear() - 2018}+ yrs` },
  { label: "Public Projects Delivered", value: `${profileData.repositories.length}` },
  { label: "Technologies Used", value: `${new Set(Object.values(profileData.techStack).flat()).size}+` },
  { label: "GitHub Repositories", value: `${profileData.repositories.length}` },
];

const services = [
  "Software Architecture",
  "Full Stack Development",
  "Cloud Solutions",
  "System Design",
  "API Development",
  "DevOps & Automation",
  "Technical Leadership",
];

const achievementCards = [
  {
    title: "Enterprise Engineering Experience",
    description: "Current experience in a globally recognized engineering organization (Alstom).",
  },
  {
    title: "Applied Analytics Product Build",
    description: "Designed and delivered Trading-Insights with data refresh, scoring, and journaling capabilities.",
  },
  {
    title: "Strong Academic Foundation",
    description: "Electronics and Communication Engineering background with systems-level project execution.",
  },
  ...profileData.awards.map((award) => ({
    title: award,
    description: "Recognized achievement from public LinkedIn profile metadata.",
  })),
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function buildHero() {
  document.getElementById("hero-summary").textContent = `${profileData.headline} Currently contributing from ${profileData.location} with focus areas across software design, full stack delivery, and scalable engineering practices.`;
}

function buildAbout() {
  const aboutText = `${profileData.summary} Engineering philosophy: ${profileData.engineeringPhilosophy}`;
  document.getElementById("about-summary").textContent = aboutText;

  const grid = document.getElementById("stats-grid");
  stats.forEach((item) => {
    const card = el("article", "stat glass");
    const value = el("strong", "", item.value);
    const label = el("span", "muted", item.label);
    card.append(value, label);
    grid.append(card);
  });
}

function buildTimeline() {
  const list = document.getElementById("timeline-list");
  profileData.timeline.forEach((item) => {
    const card = el("article", "timeline-item glass");
    const title = el("h3", "", `${item.title} · ${item.company}`);
    const meta = el("small", "", `${item.period} · ${item.location}`);
    const impact = el("p", "", item.impact);
    const ul = el("ul");
    item.responsibilities.forEach((responsibility) => {
      const li = el("li", "", responsibility);
      ul.append(li);
    });
    const chips = el("div", "chip-list");
    item.tech.forEach((t) => chips.append(el("span", "chip chip-pop", t)));
    card.append(title, meta, ul, impact, chips);
    list.append(card);
  });
}

function buildTechStack() {
  const wrapper = document.getElementById("tech-groups");
  Object.entries(profileData.techStack).forEach(([category, items]) => {
    const card = el("article", "tech-card glass");
    const h3 = el("h3", "", category);
    const chips = el("div", "chip-list");
    items.forEach((tech) => chips.append(el("span", "chip chip-pop", `${tech} · Intermediate/Advanced`)));
    card.append(h3, chips);
    wrapper.append(card);
  });
}

let activeFilter = "All";
let searchValue = "";

function buildProjectFilters() {
  const holder = document.getElementById("project-filters");
  const categories = ["All", ...new Set(profileData.repositories.map((repo) => repo.category))];
  categories.forEach((cat) => {
    const btn = el("button", `filter-btn${cat === "All" ? " active" : ""}`, cat);
    btn.type = "button";
    btn.addEventListener("click", () => {
      activeFilter = cat;
      [...holder.querySelectorAll(".filter-btn")].forEach((node) => node.classList.remove("active"));
      btn.classList.add("active");
      renderProjects();
    });
    holder.append(btn);
  });
}

function projectMatches(repo) {
  const matchesCategory = activeFilter === "All" || repo.category === activeFilter;
  const textBlob = `${repo.name} ${repo.description} ${repo.problem} ${repo.technologies.join(" ")}`.toLowerCase();
  return matchesCategory && textBlob.includes(searchValue.toLowerCase());
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = "";
  const filtered = profileData.repositories.filter(projectMatches);
  filtered.forEach((repo) => {
    const card = el("article", "project-card glass");
    const h3 = el("h3", "", repo.name);
    const desc = el("p", "", repo.description);
    const problem = el("p", "muted", `Problem solved: ${repo.problem}`);
    const featureTitle = el("strong", "", "Key features");
    const ul = el("ul");
    repo.features.forEach((feature) => ul.append(el("li", "", feature)));
    const arch = el("p", "", `Architecture: ${repo.architecture}`);
    const meta = el("p", "project-meta");
    meta.innerHTML = `<span>⭐ ${repo.stars}</span><span>🍴 ${repo.forks}</span><span>🧠 ${repo.language}</span><span>📅 ${repo.updated}</span>`;
    const chips = el("div", "chip-list");
    repo.technologies.forEach((tech) => chips.append(el("span", "chip chip-pop", tech)));
    const link = el("a", "btn secondary", "View Repository");
    link.href = repo.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.append(h3, desc, problem, featureTitle, ul, arch, meta, chips, link);
    grid.append(card);
  });

  if (!filtered.length) {
    grid.append(el("p", "muted", "No projects match the current filter/search."));
  }
}

function buildAchievements() {
  const grid = document.getElementById("achievement-grid");
  achievementCards.forEach((achievement) => {
    const card = el("article", "card glass");
    card.append(el("h3", "", achievement.title), el("p", "", achievement.description));
    grid.append(card);
  });
}

function buildServices() {
  const grid = document.getElementById("services-grid");
  services.forEach((service) => {
    const card = el("article", "card glass");
    card.append(el("h3", "", service), el("p", "muted", "Capability aligned with publicly visible profile experience and project patterns."));
    grid.append(card);
  });
}

function setupContactActions() {
  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      await navigator.clipboard.writeText(value);
      const original = button.textContent;
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = original;
      }, 1300);
    });
  });

  document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  });
}

function setupTheme() {
  const toggle = document.getElementById("theme-toggle");
  const key = "portfolio-theme";
  const stored = localStorage.getItem(key);
  if (stored === "light") {
    document.body.setAttribute("data-theme", "light");
    toggle.textContent = "🌙";
  }
  toggle.addEventListener("click", () => {
    const isLight = document.body.getAttribute("data-theme") === "light";
    if (isLight) {
      document.body.removeAttribute("data-theme");
      localStorage.setItem(key, "dark");
      toggle.textContent = "☀️";
    } else {
      document.body.setAttribute("data-theme", "light");
      localStorage.setItem(key, "light");
      toggle.textContent = "🌙";
    }
  });
}

function setupReveal() {
  document.querySelectorAll(".reveal").forEach((node, index) => {
    node.style.setProperty("--reveal-delay", `${index * 70}ms`);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible", "glow-in");
          setTimeout(() => entry.target.classList.remove("glow-in"), 900);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function setupChipReveal() {
  const chips = document.querySelectorAll(".chip-pop");
  if (!chips.length) return;
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const chip = entry.target;
        const index = Number(chip.getAttribute("data-chip-index") || 0);
        setTimeout(() => chip.classList.add("visible"), index * 45);
        obs.unobserve(chip);
      });
    },
    { threshold: 0.3 }
  );
  chips.forEach((chip, index) => {
    chip.setAttribute("data-chip-index", String(index % 12));
    observer.observe(chip);
  });
}

function setupCardTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const tiltTargets = document.querySelectorAll(".project-card, .tech-card, .timeline-item, .card, .stat");
  tiltTargets.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = ((y / rect.height) - 0.5) * -6;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function animateValue(node, end) {
  const duration = 1100;
  const start = 0;
  const startTime = performance.now();
  const decimals = Number.isInteger(end) ? 0 : 1;
  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const value = start + (end - start) * eased;
    node.textContent = decimals ? value.toFixed(decimals) : String(Math.round(value));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setupStatCounters() {
  const cards = document.querySelectorAll(".stat strong");
  if (!cards.length) return;
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        const raw = node.textContent || "";
        const match = raw.match(/^\d+(\.\d+)?/);
        if (!match) return;
        const end = Number(match[0]);
        const suffix = raw.slice(match[0].length);
        animateValue(node, end);
        setTimeout(() => {
          node.textContent = `${end}${suffix}`;
        }, 1150);
        obs.unobserve(node);
      });
    },
    { threshold: 0.5 }
  );
  cards.forEach((card) => observer.observe(card));
}

function setupParallaxBlobs() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.querySelector(".bg-blobs");
  if (!layer) return;
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 18;
    const y = (event.clientY / window.innerHeight - 0.5) * 18;
    layer.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
  });
}

function setupScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function setupHeroTypewriter() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = document.getElementById("hero-summary");
  if (!target) return;
  const full = target.textContent || "";
  target.textContent = "";
  let index = 0;
  const step = () => {
    index += 1;
    target.textContent = full.slice(0, index);
    if (index < full.length) {
      setTimeout(step, 13);
    }
  };
  setTimeout(step, 220);
}

function init() {
  buildHero();
  buildAbout();
  buildTimeline();
  buildTechStack();
  buildProjectFilters();
  renderProjects();
  buildAchievements();
  buildServices();
  setupContactActions();
  setupTheme();
  setupReveal();
  setupChipReveal();
  setupCardTilt();
  setupStatCounters();
  setupParallaxBlobs();
  setupScrollProgress();
  setupHeroTypewriter();
  document.getElementById("project-search").addEventListener("input", (event) => {
    searchValue = event.target.value || "";
    renderProjects();
  });
  document.getElementById("year").textContent = String(new Date().getFullYear());
}

init();
