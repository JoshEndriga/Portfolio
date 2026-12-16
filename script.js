const GITHUB_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`;

const PROJECTS = [
  // MOBILE APPS
  {
    id: "tcu-gather",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Flutter / Dart",
    title: "TCU: GATHER",
    meta: "Taguig City University Campus Event App",
    summary:
      "Campus event management, automated QR attendance tracking, and mother-organization clearance validation for Taguig City University.",
    description:
      "General Attendance, Tracking, and Hub for Event Reporting built for Taguig City University student organizations to streamline QR attendance and clearance validation.",
    highlights: [
      "Automated QR-based attendance tracking for campus events.",
      "Mother-organization clearance validation workflow.",
      "Built in Flutter for Android mobile deployment."
    ],
    tags: ["Flutter", "Dart", "QR Attendance", "Campus Utility"],
    repo: "https://github.com/JoshEndriga/TCU-GATHER"
  },
  {
    id: "void-space",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Flutter / Dart",
    title: "Void Space",
    meta: "Tw1sT Utility App",
    summary:
      "Offline file explorer with instant local transfer, gesture-controlled media playback, and built-in document/media reader.",
    description:
      "An all-in-one Android utility built under Tw1sT combining a classic file manager, fast local transfers, gesture media controls, and a reader.",
    highlights: [
      "Classic folder-first file explorer built for speed.",
      "Instant local file transfer and gesture-based media player.",
      "Designed under the Tw1sT obsidian dark UI standard."
    ],
    tags: ["Flutter", "Dart", "File Manager", "Local Transfer"],
    repo: "https://github.com/Tw1sT-Official/Void_Space"
  },
  {
    id: "mah-reader",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Kotlin / Jetpack Compose",
    title: "Mah Reader",
    meta: "Android Studio • Tw1sT",
    summary:
      "Full-screen Light Novel & PDF True Dark Mode reader with selective color preservation built in Kotlin and Jetpack Compose.",
    description:
      "High-performance Android reader engineered specifically for light novels and PDFs, featuring an intelligent dark-mode color preservation engine so illustrations remain natural.",
    highlights: [
      "True dark mode rendering with selective color preservation for illustrations.",
      "Built natively in Android Studio with Kotlin and Jetpack Compose.",
      "Full-screen distraction-free reading experience."
    ],
    tags: ["Android Studio", "Kotlin", "Jetpack Compose", "PDF Reader"],
    repo: "https://github.com/Tw1sT-Official/MahReader"
  },
  {
    id: "mah-sched",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Kotlin / Compose Glance",
    title: "Mah Sched",
    meta: "Android Studio • Tw1sT",
    summary:
      "Weekly scheduling and recurring daily habits app with Android home-screen widgets powered by Jetpack Compose Glance.",
    description:
      "A clean weekly schedule and habit tracker built natively for Android with home-screen Glance widgets for instant schedule visibility.",
    highlights: [
      "Organizes weekly classes, tasks, and recurring daily habits.",
      "Includes native Android home-screen widgets via Jetpack Compose Glance.",
      "Built with Kotlin in Android Studio."
    ],
    tags: ["Android Studio", "Kotlin", "Jetpack Compose", "Glance Widgets"],
    repo: "https://github.com/Tw1sT-Official/MahSched"
  },
  {
    id: "medstime",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Flutter & Android Studio",
    title: "MedsTime",
    meta: "QuadCore Team Project",
    summary:
      "Medication schedule and reminder app designed to help users stay consistent with daily doses.",
    description:
      "Mobile health utility developed with QuadCore to track medication schedules, dosages, and timely reminders.",
    highlights: [
      "Tracks medication times and daily adherence.",
      "Built across Android Studio and Flutter iterations.",
      "Collaborative project under the QuadCore-023 organization."
    ],
    tags: ["Flutter", "Android Studio", "Health Utility", "QuadCore"],
    repo: "https://github.com/QuadCore-023/MedsTime"
  },
  {
    id: "impact",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Flutter & Android Studio",
    title: "IMPACT",
    meta: "QuadCore Team Project",
    summary:
      "Interactive Mobile Polling And Consensus Tool for group decision-making and student voting.",
    description:
      "A mobile polling and consensus application built by QuadCore to run structured polls and collect real-time group decisions.",
    highlights: [
      "Supports structured mobile polling and consensus workflows.",
      "Developed across Android Studio and Flutter.",
      "Designed for fast, accessible voting on mobile devices."
    ],
    tags: ["Flutter", "Android Studio", "Polling", "QuadCore"],
    repo: "https://github.com/QuadCore-023/Interactive-Mobile-Polling-and-Consensus-Tool"
  },
  {
    id: "iztime",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Flutter & Android Studio",
    title: "izTIME! (PingMeh)",
    meta: "Tw1sT Utility App",
    summary:
      "Custom alarm and time-alert mobile utility evolved from the PingMeh Android project into Flutter.",
    description:
      "A focused alarm and time-notification app originally prototyped as PingMeh in Android Studio and expanded in Flutter under Tw1sT.",
    highlights: [
      "Custom alert and alarm management.",
      "Migrated from native Android Studio prototype to Flutter.",
      "Built for reliable full-screen daily use."
    ],
    tags: ["Flutter", "Android Studio", "Utility", "Tw1sT"],
    repo: "https://github.com/Tw1sT-Official/izTIME"
  },
  {
    id: "mah-oc",
    category: "mobile",
    typeLabel: "Mobile App",
    stack: "Flutter / Dart",
    title: "Mah OC",
    meta: "Tw1sT Creative Tool",
    summary:
      "Original Character (OC) vault and world-building companion app for writers, artists, and game designers.",
    description:
      "A dedicated offline-friendly character manager for storing OC profiles, lore, traits, and creative notes.",
    highlights: [
      "Structured character sheets and lore organization.",
      "Tailored for game writers, artists, and world-builders.",
      "Built in Flutter under Tw1sT."
    ],
    tags: ["Flutter", "Dart", "Creative Tool", "Tw1sT"],
    repo: "https://github.com/Tw1sT-Official/MahOC"
  },
  {
    id: "twist-utilities",
    category: "mobile",
    typeLabel: "Mobile Suite",
    stack: "Flutter / Dart",
    title: "Tw1sT Utility Suite",
    meta: "Tw1sT Hub • Mah Wallet • Mah Card • Mah Network",
    summary:
      "Collection of offline-first personal Android apps: squad hub, PHP cash/loan tracker, QR business card vault, and live network monitor.",
    description:
      "A cohesive suite of custom Flutter utility applications built for daily personal use under the Tw1sT brand.",
    highlights: [
      "Tw1sT Hub — Private gaming community & squad command center.",
      "Mah Wallet — Offline physical cash, e-wallet & borrow/loan tracker in PHP.",
      "Mah Card — Executive digital business card & offline-first QR profile vault.",
      "Mah Network — Live task-manager style network monitor & speed tester."
    ],
    tags: ["Flutter", "Dart", "Offline-First", "Tw1sT Suite"]
  },

  // GAMES
  {
    id: "aral-tayo",
    category: "games",
    typeLabel: "Game • Thesis",
    stack: "Unity / C#",
    title: "Aral Tayo!",
    meta: "Undergraduate Thesis Game • QuadCore",
    summary:
      "Educational Unity game developed as an undergraduate Computer Science thesis project.",
    description:
      "An interactive educational game built in Unity (C#) with the QuadCore team for our undergraduate thesis.",
    highlights: [
      "Built in Unity Engine using C#.",
      "Combines educational objectives with interactive gameplay loops.",
      "Developed collaboratively under QuadCore-023."
    ],
    tags: ["Unity", "C#", "Game Design", "Thesis"],
    repo: "https://github.com/QuadCore-023/AralTayo"
  },
  {
    id: "operation-survival",
    category: "games",
    typeLabel: "Game",
    stack: "Godot 4",
    title: "Operation: Survival",
    meta: "Godot Prototype — Barangay Tanyag",
    summary:
      "Survival game prototype set in Barangay Tanyag, built in Godot Engine.",
    description:
      "A Godot Engine survival prototype inspired by local Barangay Tanyag settings, focusing on core survival mechanics and level design.",
    highlights: [
      "Built in Godot Engine (Prototype v1.7).",
      "Localized setting inspired by Barangay Tanyag, Taguig.",
      "Collaborative build with 3B-G-X."
    ],
    tags: ["Godot", "Game Dev", "Prototype", "Level Design"],
    repo: "https://github.com/3B-G-X/OPERATION-Survival-Prototype"
  },
  {
    id: "a-void",
    category: "games",
    typeLabel: "Game",
    stack: "Flutter / Dart",
    title: "A-VOID",
    meta: "Tw1sT Mobile Game",
    summary:
      "Fast-paced mobile arcade game built with Flutter under Tw1sT.",
    description:
      "An arcade-style mobile game built in Flutter focusing on responsive touch controls and quick replayable sessions.",
    highlights: [
      "Smooth full-screen mobile gameplay built in Flutter.",
      "Custom Tw1sT visual direction and UI.",
      "Open-sourced under Tw1sT-Official."
    ],
    tags: ["Flutter", "Mobile Game", "Arcade", "Tw1sT"],
    repo: "https://github.com/Tw1sT-Official/A-VOID"
  },
  {
    id: "da-reel-bait",
    category: "games",
    typeLabel: "Game",
    stack: "Flutter / Dart",
    title: "Da Reel Bait",
    meta: "Tw1sT Mobile Game",
    summary:
      "Mobile fishing game built in Flutter with custom catch mechanics and progression.",
    description:
      "A casual mobile fishing game developed in Flutter under Tw1sT.",
    highlights: [
      "Interactive reel/catch mechanics built for mobile screens.",
      "Clean, full-screen dark UI design.",
      "Hosted on GitHub under Tw1sT-Official."
    ],
    tags: ["Flutter", "Mobile Game", "Game Design", "Tw1sT"],
    repo: "https://github.com/Tw1sT-Official/DaReelBait"
  },
  {
    id: "twist-originals",
    category: "games",
    typeLabel: "Games",
    stack: "Flutter & Godot",
    title: "Mirai Senso, Currency Wars, Mah Guild Life & Business Manager",
    meta: "Original Strategy & Simulation Builds",
    summary:
      "Original strategy, high-roller debt, adventurer guild branch simulator, and Godot business management games.",
    description:
      "A collection of original simulation and strategy games exploring economy loops, management systems, and custom UI.",
    highlights: [
      "Mirai Senso (未来戦争) & Currency Wars: High Roller Debt — Flutter strategy & economy games.",
      "Mah Guild Life — Adventurer & Merchant Guild Branch Simulator by Tw1sT.",
      "Business Manager — Godot 4 business management simulation."
    ],
    tags: ["Flutter", "Godot", "Simulation", "Systems Design"]
  },
  {
    id: "indie-and-modding",
    category: "games",
    typeLabel: "Game Dev & Modding",
    stack: "Design • Writing • Modding",
    title: "Indie Game Direction, Modding & Animation",
    meta: "Unreleased Indie Game • Minecraft • Rusted Warfare • HH-Weab Club",
    summary:
      "Game/Creative Director, Lead Designer & Writer for an unreleased indie game; custom mods for Minecraft & Rusted Warfare; Animation Director for HH-Weab Club.",
    description:
      "Hands-on creative leadership across indie game production, community game modding, and club animation projects.",
    highlights: [
      "Game/Creative Director, Lead Designer & Writer for an unreleased indie title.",
      "Custom gameplay mods and assets for Minecraft and Rusted Warfare.",
      "Animation Director coordinating visual production for HH-Weab Club."
    ],
    tags: ["Creative Direction", "Narrative Writing", "Minecraft", "Rusted Warfare"]
  },

  // WEBSITES
  {
    id: "tcu-lost-and-found",
    category: "web",
    typeLabel: "Website",
    stack: "Next.js • TypeScript • Tailwind",
    title: "TCU Lost & Found",
    meta: "University Web Platform • QuadCore",
    summary:
      "Web platform for reporting, searching, and claiming lost items across Taguig City University.",
    description:
      "A Next.js and TypeScript web application built for Taguig City University to centralize lost-and-found item tracking.",
    highlights: [
      "Modern full-stack web architecture using Next.js, TypeScript, and Tailwind CSS.",
      "Streamlines reporting and matching of lost campus items.",
      "Built collaboratively under QuadCore-023."
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Campus Web App"],
    repo: "https://github.com/QuadCore-023/University-Lost-and-Found"
  },
  {
    id: "novara-admin",
    category: "web",
    typeLabel: "Web Dashboard",
    stack: "React • TypeScript • Tailwind",
    title: "NOVARA Admin Portal",
    meta: "Admin Dashboard & Unity Companion • QuadCore",
    summary:
      "React and TypeScript admin dashboard built alongside the Novara Unity project.",
    description:
      "Web administration portal built with React, TypeScript, and Tailwind CSS to manage data and operations for the Novara ecosystem.",
    highlights: [
      "Responsive admin dashboard built with React and TypeScript.",
      "Paired with the Novara Unity C# client.",
      "Developed with the QuadCore-023 team."
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Admin Dashboard"],
    repo: "https://github.com/QuadCore-023/NOVARA"
  },
  {
    id: "pixelfuse-ph",
    category: "web",
    typeLabel: "Website",
    stack: "Next.js • TypeScript • Tailwind",
    title: "PixelFuse PH",
    meta: "Web Platform • QuadCore",
    summary:
      "Modern Next.js and Tailwind CSS web platform built with the QuadCore team.",
    description:
      "Responsive web application developed in Next.js, TypeScript, and Tailwind CSS under QuadCore-023.",
    highlights: [
      "Component-driven UI built with Next.js and Tailwind CSS.",
      "Type-safe codebase in TypeScript.",
      "Open-sourced under QuadCore-023."
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Web Dev"],
    repo: "https://github.com/QuadCore-023/PixelFusePH"
  },
  {
    id: "u-nailed-it",
    category: "web",
    typeLabel: "Website",
    stack: "React • Vite • HTML/CSS/JS",
    title: "U-Nailed-It!",
    meta: "Collaborative Web App",
    summary:
      "Interactive web application developed collaboratively using React and Vite.",
    description:
      "Frontend web project built with React, Vite, and modern web standards.",
    highlights: [
      "Fast React + Vite frontend setup.",
      "Clean, responsive layout and interactive UI.",
      "Collaborative GitHub repository."
    ],
    tags: ["React", "Vite", "JavaScript", "Frontend"],
    repo: "https://github.com/CarlGiovani/U-Nailed-It-"
  },

  // LEADERSHIP & EVENTS
  {
    id: "robotcu-css",
    category: "leadership",
    typeLabel: "Leadership",
    stack: "External VP • PIO",
    title: "RoboTCU & Computer Science Society",
    meta: "Taguig City University • May 2024 – July 2025",
    summary:
      "External Vice-President of RoboTCU and PIO – External for Computer Science Society & BSCS-B2023.",
    description:
      "Served in dual student leadership roles handling external partnerships, inter-school collaborations, official announcements, and promotional graphics.",
    highlights: [
      "Managed external relations and inter-school coordination for RoboTCU.",
      "Produced announcements and graphic design materials for CSS and BSCS-B2023.",
      "Coordinated department and robotics community activities."
    ],
    tags: ["Student Leadership", "External Relations", "Graphic Design"]
  },
  {
    id: "ph-conventions",
    category: "leadership",
    typeLabel: "Event Operations",
    stack: "7+ Flagship Events",
    title: "Philippine Gaming & Esports Conventions",
    meta: "Event Staff • April 2022 – Present",
    summary:
      "On-site operations across ESGS, REV Major, TOYCON PH, Cosplay Mania, Cosplay Matsuri, Fanfest, and UNBOX CON.",
    description:
      "Supported high-volume convention logistics, crowd flow, and attendee assistance for Anime Alliance Philippines, Gariath Concepts, Cosplay.ph, and UNBOX LIVE.",
    highlights: [
      "Gariath Concepts: ESGS 2022 & REV Major 2022.",
      "Cosplay.ph: Cosplay Mania 2022, Cosplay Matsuri 2022 & Fanfest 2022.",
      "Anime Alliance Philippines & UNBOX LIVE: TOYCON PH 2022 & UNBOX CON 2022."
    ],
    tags: ["Event Staff", "Esports", "Operations", "Crowd Coordination"]
  },
  {
    id: "rainchem-and-community",
    category: "leadership",
    typeLabel: "Research & Community",
    stack: "Corporate & Online",
    title: "Rainchem International & Pokémon Ascension RPG",
    meta: "Market Research (2020) • Community Manager (2017 – 2019)",
    summary:
      "Corporate market research for Rainchem International Inc. and 2+ years moderating & managing Pokémon Ascension RPG.",
    description:
      "Combined analytical market research experience in a corporate environment with multi-year online community leadership.",
    highlights: [
      "Rainchem International Inc. (Jan–May 2020): Market research and structured industry reporting.",
      "Pokémon Ascension RPG (Sep 2017–Dec 2019): Game moderation, conflict resolution, and player support."
    ],
    tags: ["Market Research", "Community Management", "Moderation"]
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterTabs = document.querySelectorAll(".filter-tab");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalDesc = document.getElementById("modalDesc");
const modalHighlights = document.getElementById("modalHighlights");
const modalTags = document.getElementById("modalTags");
const modalRepo = document.getElementById("modalRepo");
const toast = document.getElementById("toast");

function renderProjects(filter = "all") {
  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <div>
          <div class="project-card-top">
            <span class="project-type">${p.typeLabel}</span>
            <span class="project-stack">${p.stack}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
        </div>
        <div class="project-footer">
          <button type="button" class="card-link" data-open="${p.id}">
            Details &rarr;
          </button>
          ${
            p.repo
              ? `<a href="${p.repo}" target="_blank" rel="noopener" class="card-link card-link-muted">
                  ${GITHUB_ICON}
                  <span>GitHub</span>
                </a>`
              : `<span class="card-link card-link-muted" style="cursor:default;opacity:0.65;">Local / Private</span>`
          }
        </div>
      </article>
    `
    )
    .join("");

  projectsGrid.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });
}

function openModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  modalCategory.textContent = `${p.typeLabel}  •  ${p.stack}`;
  modalTitle.textContent = p.title;
  modalMeta.textContent = p.meta;
  modalDesc.textContent = p.description;
  modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
  modalTags.innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");

  if (p.repo) {
    modalRepo.href = p.repo;
    modalRepo.hidden = false;
  } else {
    modalRepo.hidden = true;
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderProjects(tab.dataset.filter);
  });
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Inline PDF Previewer
const previewTabs = document.querySelectorAll(".preview-tab");
const togglePreviewBtn = document.getElementById("togglePreview");
const previewWrap = document.getElementById("previewWrap");
const docFrame = document.getElementById("docFrame");

togglePreviewBtn.addEventListener("click", () => {
  const willShow = previewWrap.hidden;
  previewWrap.hidden = !willShow;
  togglePreviewBtn.textContent = willShow ? "Hide Inline Preview" : "Show Inline Preview";
});

previewTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    previewTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    docFrame.src = tab.dataset.doc;
    if (previewWrap.hidden) {
      previewWrap.hidden = false;
      togglePreviewBtn.textContent = "Hide Inline Preview";
    }
  });
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const iconSun = document.getElementById("iconSun");
const iconMoon = document.getElementById("iconMoon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  iconSun.hidden = theme === "light";
  iconMoon.hidden = theme === "dark";
  localStorage.setItem("portfolio-theme", theme);
}

applyTheme(localStorage.getItem("portfolio-theme") || "dark");
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Copy to Clipboard
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      showToast(`Copied ${btn.dataset.copy}`);
    } catch {
      showToast("Could not copy automatically.");
    }
  });
});

// Active Nav Highlight
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`)
        );
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((s) => observer.observe(s));

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects("all");
