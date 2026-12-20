const GITHUB_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`;

let ALL_PROJECTS = [];

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hydrateSite(portfolio, githubData) {
  if (portfolio.site) {
    if (portfolio.site.title) document.title = portfolio.site.title;
    if (portfolio.site.wordmark) {
      document.getElementById("siteWordmark").textContent = portfolio.site.wordmark;
    }
    if (portfolio.site.copyrightName) {
      document.getElementById("copyrightName").textContent = portfolio.site.copyrightName;
    }
  }

  if (portfolio.hero) {
    document.getElementById("heroKicker").textContent = portfolio.hero.kicker || "";
    document.getElementById("heroTitle").textContent = portfolio.hero.name || "";
    document.getElementById("heroLead").textContent = portfolio.hero.lead || "";

    if (Array.isArray(portfolio.hero.meta)) {
      document.getElementById("heroMeta").innerHTML = portfolio.hero.meta
        .map(
          (m) => `
          <div class="meta-item">
            <span class="meta-label">${esc(m.label)}</span>
            <span class="meta-val">${esc(m.value)}</span>
          </div>`
        )
        .join("");
    }
  }

  // Experience
  if (Array.isArray(portfolio.experience)) {
    document.getElementById("experienceList").innerHTML = portfolio.experience
      .map(
        (e) => `
        <article class="entry">
          <div class="entry-head">
            <h4>${esc(e.role)}</h4>
            <span class="entry-date">${esc(e.date)}</span>
          </div>
          <p class="entry-org">${esc(e.org)}</p>
          <p class="entry-desc">${esc(e.description)}</p>
        </article>`
      )
      .join("");
  }

  // Education
  if (Array.isArray(portfolio.education)) {
    document.getElementById("educationList").innerHTML = portfolio.education
      .map(
        (ed) => `
        <article class="entry">
          <div class="entry-head">
            <h4>${esc(ed.school)}</h4>
            <span class="entry-date">${esc(ed.date)}</span>
          </div>
          <p class="entry-org">${esc(ed.degree)}</p>
          <p class="entry-desc">${esc(ed.details)}</p>
        </article>`
      )
      .join("");
  }

  // Certifications
  if (Array.isArray(portfolio.certifications)) {
    document.getElementById("certsList").innerHTML = portfolio.certifications
      .map(
        (c) => `
        <li>
          <strong>${esc(c.title)}</strong>
          <span>${esc(c.issuer)}</span>
        </li>`
      )
      .join("");
  }

  // Documents
  if (portfolio.documents) {
    const d = portfolio.documents;
    if (d.resumePdf) {
      document.getElementById("heroResumeLink").href = d.resumePdf;
      document.getElementById("docResumeView").href = d.resumePdf;
      document.getElementById("docResumeDl").href = d.resumePdf;
      document.getElementById("tabResume").dataset.doc = d.resumePdf;
      document.getElementById("docFrame").src = d.resumePdf;
    }
    if (d.resumeDocx) document.getElementById("docResumeDocx").href = d.resumeDocx;
    if (d.cvPdf) {
      document.getElementById("heroCvLink").href = d.cvPdf;
      document.getElementById("docCvView").href = d.cvPdf;
      document.getElementById("docCvDl").href = d.cvPdf;
      document.getElementById("tabCv").dataset.doc = d.cvPdf;
    }
    if (d.cvDocx) document.getElementById("docCvDocx").href = d.cvDocx;
  }

  // Skills
  if (Array.isArray(portfolio.skills)) {
    document.getElementById("skillsTable").innerHTML = portfolio.skills
      .map(
        (s) => `
        <div class="skill-row">
          <h3>${esc(s.group)}</h3>
          <p>${esc(s.items)}</p>
        </div>`
      )
      .join("");
  }

  // Contact
  if (portfolio.contact) {
    const c = portfolio.contact;
    document.getElementById("contactLead").textContent = c.lead || "";
    const emailEl = document.getElementById("contactEmail");
    emailEl.textContent = c.email || "";
    emailEl.href = `mailto:${c.email || ""}`;
    document.getElementById("copyEmailBtn").dataset.copy = c.email || "";

    const phoneEl = document.getElementById("contactPhone");
    phoneEl.textContent = c.phone || "";
    phoneEl.href = `tel:${(c.phone || "").replace(/[^+\d]/g, "")}`;
    document.getElementById("copyPhoneBtn").dataset.copy = c.phone || "";

    document.getElementById("contactAddress").textContent = c.address || "";
  }

  // Merge GitHub Repos + Overrides + Manual Projects
  const hiddenSet = new Set(
    (portfolio.githubSync?.hiddenRepos || []).map((r) => r.toLowerCase())
  );
  const overrides = portfolio.repoOverrides || {};
  const syncedRepos = Array.isArray(githubData?.repos) ? githubData.repos : [];

  const repoProjects = syncedRepos
    .filter((r) => !hiddenSet.has(r.fullName.toLowerCase()))
    .map((r) => {
      const ov = overrides[r.fullName] || {};
      const updatedDate = r.updatedAt ? r.updatedAt.slice(0, 10) : "";
      return {
        id: `gh-${r.fullName.replace(/[^a-zA-Z0-9]/g, "-")}`,
        category: ov.category || r.category || "web",
        typeLabel: ov.typeLabel || r.typeLabel || "Repository",
        stack: ov.stack || r.stack || "GitHub",
        title: ov.title || r.title || r.name,
        meta: `${r.owner} • GitHub Repository${updatedDate ? ` • Updated ${updatedDate}` : ""}`,
        summary: ov.summary || r.description,
        description: ov.description || ov.summary || r.description,
        highlights: Array.isArray(ov.highlights) && ov.highlights.length
          ? ov.highlights
          : [
              `Repository: ${r.fullName}`,
              `Primary stack: ${ov.stack || r.stack}`,
              r.homepage ? `Live URL: ${r.homepage}` : "Synced automatically from GitHub."
            ],
        tags: Array.isArray(ov.tags) && ov.tags.length ? ov.tags : r.tags || [r.stack],
        repo: r.url
      };
    });

  const manualProjects = Array.isArray(portfolio.manualProjects)
    ? portfolio.manualProjects
    : [];

  ALL_PROJECTS = [...repoProjects, ...manualProjects];

  if (githubData?.syncedAt) {
    const syncDate = new Date(githubData.syncedAt).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
    document.getElementById("syncNote").textContent =
      `Academic, collaborative, and independent builds synced automatically from GitHub (${repoProjects.length} repositories • last synced ${syncDate}).`;
  }

  renderProjects("all");
}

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
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === filter);

  if (!list.length) {
    projectsGrid.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;">No projects in this category yet.</p>`;
    return;
  }

  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <div>
          <div class="project-card-top">
            <span class="project-type">${esc(p.typeLabel)}</span>
            <span class="project-stack">${esc(p.stack)}</span>
          </div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-summary">${esc(p.summary)}</p>
        </div>
        <div class="project-footer">
          <button type="button" class="card-link" data-open="${esc(p.id)}">
            Details &rarr;
          </button>
          ${
            p.repo
              ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener" class="card-link card-link-muted">
                  ${GITHUB_ICON}
                  <span>GitHub</span>
                </a>`
              : `<span class="card-link card-link-muted" style="cursor:default;opacity:0.6;">Local / Private</span>`
          }
        </div>
      </article>`
    )
    .join("");

  projectsGrid.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });
}

function openModal(id) {
  const p = ALL_PROJECTS.find((item) => item.id === id);
  if (!p) return;

  modalCategory.textContent = `${p.typeLabel}  •  ${p.stack}`;
  modalTitle.textContent = p.title;
  modalMeta.textContent = p.meta || "";
  modalDesc.textContent = p.description || p.summary || "";
  modalHighlights.innerHTML = (p.highlights || [])
    .map((h) => `<li>${esc(h)}</li>`)
    .join("");
  modalTags.innerHTML = (p.tags || [])
    .map((t) => `<span class="tag">${esc(t)}</span>`)
    .join("");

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

async function init() {
  try {
    const bust = `v=${Date.now()}`;
    const [pRes, gRes] = await Promise.all([
      fetch(`data/portfolio.json?${bust}`, { cache: "no-cache" }),
      fetch(`data/github-repos.json?${bust}`, { cache: "no-cache" })
    ]);
    const portfolio = await pRes.json();
    const githubData = gRes.ok ? await gRes.json() : { repos: [] };
    hydrateSite(portfolio, githubData);
  } catch (err) {
    console.warn("Could not load JSON (if opening via file://, run a local server or view on GitHub Pages):", err);
  }
}

init();
