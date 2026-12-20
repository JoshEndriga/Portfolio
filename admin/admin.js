const SESSION_KEY = "portfolio_admin_session";
const TOKEN_KEY = "portfolio_gh_pat";
const REPO_KEY = "portfolio_gh_repo";
const BRANCH_KEY = "portfolio_gh_branch";
const LOCAL_AUTH_KEY = "portfolio_admin_auth_override";

let authConfig = null;
let portfolio = null;
let githubData = { repos: [], syncedAt: "" };

const toast = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function sha256Fallback(ascii) {
  const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
  const maxWord = Math.pow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = ascii.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

async function sha256Hex(text) {
  if (window.crypto && window.crypto.subtle) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {}
  }
  return sha256Fallback(unescape(encodeURIComponent(text)));
}

function getGhConfig() {
  return {
    token: localStorage.getItem(TOKEN_KEY) || "",
    repo: localStorage.getItem(REPO_KEY) || "JoshEndriga/Portfolio",
    branch: localStorage.getItem(BRANCH_KEY) || "main"
  };
}

function updateGhBadge() {
  const { token, repo } = getGhConfig();
  const badge = document.getElementById("ghStatusBadge");
  if (token) {
    badge.textContent = `GitHub: Connected (${repo})`;
    badge.classList.add("connected");
  } else {
    badge.textContent = "GitHub: Token Not Set";
    badge.classList.remove("connected");
  }
}

async function ghCommitFile(path, contentBase64, message) {
  const { token, repo, branch } = getGhConfig();
  if (!token) {
    throw new Error("Please set your GitHub Personal Access Token in Account & GitHub Token first.");
  }
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  let sha = undefined;
  const check = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (check.ok) {
    const existing = await check.json();
    sha = existing.sha;
  }

  const res = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message,
      content: contentBase64,
      branch,
      ...(sha ? { sha } : {})
    })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `GitHub API error (${res.status})`);
  }
  return res.json();
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// --- AUTH ---
async function loadAuthConfig() {
  const local = localStorage.getItem(LOCAL_AUTH_KEY);
  try {
    const res = await fetch(`../data/admin-auth.json?v=${Date.now()}`, { cache: "no-cache" });
    if (res.ok) {
      authConfig = await res.json();
    }
  } catch {
    // fallback if opened locally
  }
  if (local) {
    try {
      const parsed = JSON.parse(local);
      if (!authConfig || (parsed.updatedAt || "") >= (authConfig.updatedAt || "")) {
        authConfig = parsed;
      }
    } catch {}
  }
  if (!authConfig) {
    authConfig = {
      username: "admin",
      salt: "rowell-portfolio-v1-salt",
      hash: "064ee88172d7dd9fc88c12d34e7b04a309720e276bfbe4b1669d10b2bf96a6d6"
    };
  }
}

async function verifyCredentials(username, password) {
  const hash = await sha256Hex(`${authConfig.salt}:${username}:${password}`);
  return username === authConfig.username && hash === authConfig.hash;
}

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value;
  const errEl = document.getElementById("loginError");
  errEl.hidden = true;
  submitBtn.disabled = true;
  submitBtn.textContent = "Signing in...";

  try {
    if (!authConfig) {
      await loadAuthConfig();
    }
    const ok = await verifyCredentials(user, pass);
    if (!ok) {
      errEl.textContent = "Invalid username or password.";
      errEl.hidden = false;
      return;
    }
    sessionStorage.setItem(SESSION_KEY, "1");
    await openDashboard();
    showToast("Signed in successfully.");
  } catch (err) {
    errEl.textContent = `Sign-in error: ${err.message || err}`;
    errEl.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign In";
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  document.getElementById("adminApp").hidden = true;
  document.getElementById("loginView").hidden = false;
  document.getElementById("loginPass").value = "";
});

// --- TABS ---
document.querySelectorAll(".side-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".side-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`panel-${tab.dataset.panel}`).classList.add("active");
  });
});

// --- LOAD & RENDER CMS FORMS ---
async function openDashboard() {
  document.getElementById("loginView").hidden = true;
  document.getElementById("adminApp").hidden = false;

  const cfg = getGhConfig();
  document.getElementById("f_ghRepo").value = cfg.repo;
  document.getElementById("f_ghBranch").value = cfg.branch;
  document.getElementById("f_ghToken").value = cfg.token;
  document.getElementById("authNewUser").value = authConfig.username || "admin";
  updateGhBadge();

  try {
    const bust = `v=${Date.now()}`;
    const [pRes, gRes] = await Promise.all([
      fetch(`../data/portfolio.json?${bust}`, { cache: "no-cache" }),
      fetch(`../data/github-repos.json?${bust}`, { cache: "no-cache" })
    ]);
    portfolio = await pRes.json();
    githubData = gRes.ok ? await gRes.json() : { repos: [] };
    populateAllForms();
  } catch (err) {
    showToast("Could not load JSON files. Make sure you are on GitHub Pages or a local web server.");
  }
}

function escAttr(v = "") {
  return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function populateAllForms() {
  document.getElementById("f_siteTitle").value = portfolio.site?.title || "";
  document.getElementById("f_wordmark").value = portfolio.site?.wordmark || "";
  document.getElementById("f_heroKicker").value = portfolio.hero?.kicker || "";
  document.getElementById("f_heroName").value = portfolio.hero?.name || "";
  document.getElementById("f_heroLead").value = portfolio.hero?.lead || "";

  document.getElementById("f_contactLead").value = portfolio.contact?.lead || "";
  document.getElementById("f_contactEmail").value = portfolio.contact?.email || "";
  document.getElementById("f_contactPhone").value = portfolio.contact?.phone || "";
  document.getElementById("f_contactAddress").value = portfolio.contact?.address || "";

  document.getElementById("f_ghPrimary").value = portfolio.githubSync?.primaryUsername || "JoshEndriga";
  document.getElementById("f_ghAutoOrgs").checked = portfolio.githubSync?.autoDiscoverOrgs !== false;
  document.getElementById("f_ghAccounts").value = (portfolio.githubSync?.accounts || []).join(", ");
  document.getElementById("f_ghExtra").value = (portfolio.githubSync?.extraRepos || []).join(", ");

  renderHeroMeta();
  renderExperience();
  renderEducation();
  renderCerts();
  renderSkills();
  renderGithubRepos();
  renderManualProjects();
}

function renderHeroMeta() {
  const wrap = document.getElementById("heroMetaEditor");
  const list = portfolio.hero.meta || [];
  wrap.innerHTML = list
    .map(
      (m, i) => `
      <div class="item-box">
        <div class="grid-2">
          <label class="field"><span>Label</span><input type="text" value="${escAttr(m.label)}" data-meta-k="label" data-idx="${i}" /></label>
          <label class="field"><span>Value</span><input type="text" value="${escAttr(m.value)}" data-meta-k="value" data-idx="${i}" /></label>
        </div>
        <div><button type="button" class="btn btn-danger btn-sm" data-del-meta="${i}">Remove</button></div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-meta-k]").forEach((el) => {
    el.addEventListener("input", () => {
      portfolio.hero.meta[el.dataset.idx][el.dataset.metaK] = el.value;
    });
  });
  wrap.querySelectorAll("[data-del-meta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      portfolio.hero.meta.splice(Number(btn.dataset.delMeta), 1);
      renderHeroMeta();
    });
  });
}

function renderExperience() {
  const wrap = document.getElementById("expEditor");
  const list = portfolio.experience || [];
  wrap.innerHTML = list
    .map(
      (e, i) => `
      <div class="item-box">
        <div class="grid-2">
          <label class="field"><span>Role / Title</span><input type="text" value="${escAttr(e.role)}" data-exp-k="role" data-idx="${i}" /></label>
          <label class="field"><span>Date Range</span><input type="text" value="${escAttr(e.date)}" data-exp-k="date" data-idx="${i}" /></label>
        </div>
        <label class="field"><span>Organization</span><input type="text" value="${escAttr(e.org)}" data-exp-k="org" data-idx="${i}" /></label>
        <label class="field"><span>Description</span><textarea rows="2" data-exp-k="description" data-idx="${i}">${escAttr(e.description)}</textarea></label>
        <div><button type="button" class="btn btn-danger btn-sm" data-del-exp="${i}">Remove Role</button></div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-exp-k]").forEach((el) => {
    el.addEventListener("input", () => {
      portfolio.experience[el.dataset.idx][el.dataset.expK] = el.value;
    });
  });
  wrap.querySelectorAll("[data-del-exp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      portfolio.experience.splice(Number(btn.dataset.delExp), 1);
      renderExperience();
    });
  });
}

function renderEducation() {
  const wrap = document.getElementById("eduEditor");
  const list = portfolio.education || [];
  wrap.innerHTML = list
    .map(
      (ed, i) => `
      <div class="item-box">
        <div class="grid-2">
          <label class="field"><span>School</span><input type="text" value="${escAttr(ed.school)}" data-edu-k="school" data-idx="${i}" /></label>
          <label class="field"><span>Years</span><input type="text" value="${escAttr(ed.date)}" data-edu-k="date" data-idx="${i}" /></label>
        </div>
        <label class="field"><span>Degree / Strand</span><input type="text" value="${escAttr(ed.degree)}" data-edu-k="degree" data-idx="${i}" /></label>
        <label class="field"><span>Highlights</span><textarea rows="2" data-edu-k="details" data-idx="${i}">${escAttr(ed.details)}</textarea></label>
        <div><button type="button" class="btn btn-danger btn-sm" data-del-edu="${i}">Remove School</button></div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-edu-k]").forEach((el) => {
    el.addEventListener("input", () => {
      portfolio.education[el.dataset.idx][el.dataset.eduK] = el.value;
    });
  });
  wrap.querySelectorAll("[data-del-edu]").forEach((btn) => {
    btn.addEventListener("click", () => {
      portfolio.education.splice(Number(btn.dataset.delEdu), 1);
      renderEducation();
    });
  });
}

function renderCerts() {
  const wrap = document.getElementById("certsEditor");
  const list = portfolio.certifications || [];
  wrap.innerHTML = list
    .map(
      (c, i) => `
      <div class="item-box">
        <div class="grid-2">
          <label class="field"><span>Title</span><input type="text" value="${escAttr(c.title)}" data-cert-k="title" data-idx="${i}" /></label>
          <label class="field"><span>Issuer / Type</span><input type="text" value="${escAttr(c.issuer)}" data-cert-k="issuer" data-idx="${i}" /></label>
        </div>
        <div><button type="button" class="btn btn-danger btn-sm" data-del-cert="${i}">Remove</button></div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-cert-k]").forEach((el) => {
    el.addEventListener("input", () => {
      portfolio.certifications[el.dataset.idx][el.dataset.certK] = el.value;
    });
  });
  wrap.querySelectorAll("[data-del-cert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      portfolio.certifications.splice(Number(btn.dataset.delCert), 1);
      renderCerts();
    });
  });
}

function renderSkills() {
  const wrap = document.getElementById("skillsEditor");
  const list = portfolio.skills || [];
  wrap.innerHTML = list
    .map(
      (s, i) => `
      <div class="item-box">
        <label class="field"><span>Category</span><input type="text" value="${escAttr(s.group)}" data-skill-k="group" data-idx="${i}" /></label>
        <label class="field"><span>Skills (comma-separated)</span><textarea rows="2" data-skill-k="items" data-idx="${i}">${escAttr(s.items)}</textarea></label>
        <div><button type="button" class="btn btn-danger btn-sm" data-del-skill="${i}">Remove Group</button></div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-skill-k]").forEach((el) => {
    el.addEventListener("input", () => {
      portfolio.skills[el.dataset.idx][el.dataset.skillK] = el.value;
    });
  });
  wrap.querySelectorAll("[data-del-skill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      portfolio.skills.splice(Number(btn.dataset.delSkill), 1);
      renderSkills();
    });
  });
}

function renderGithubRepos() {
  const wrap = document.getElementById("reposEditor");
  const repos = githubData.repos || [];
  document.getElementById("repoCount").textContent = repos.length;
  document.getElementById("lastSyncInfo").textContent = githubData.syncedAt
    ? `Last synced: ${new Date(githubData.syncedAt).toLocaleString()}`
    : "Not synced yet.";

  const hidden = new Set((portfolio.githubSync.hiddenRepos || []).map((x) => x.toLowerCase()));
  portfolio.repoOverrides = portfolio.repoOverrides || {};

  wrap.innerHTML = repos
    .map((r) => {
      const ov = portfolio.repoOverrides[r.fullName] || {};
      const isHidden = hidden.has(r.fullName.toLowerCase());
      const cat = ov.category || r.category || "web";
      return `
      <div class="item-box">
        <div class="repo-box-head">
          <div>
            <div class="repo-name">${escAttr(r.fullName)}</div>
            <div class="repo-meta">Detected: ${escAttr(r.stack)} • Updated ${escAttr((r.updatedAt || "").slice(0, 10))}</div>
          </div>
          <label class="row-gap small" style="cursor:pointer;">
            <input type="checkbox" data-repo-visible="${escAttr(r.fullName)}" ${isHidden ? "" : "checked"} />
            <span>Visible on Portfolio</span>
          </label>
        </div>
        <div class="grid-2">
          <label class="field"><span>Display Title</span><input type="text" value="${escAttr(ov.title || r.title)}" data-ov-repo="${escAttr(r.fullName)}" data-ov-k="title" /></label>
          <label class="field">
            <span>Category</span>
            <select data-ov-repo="${escAttr(r.fullName)}" data-ov-k="category">
              <option value="mobile" ${cat === "mobile" ? "selected" : ""}>Mobile Apps</option>
              <option value="web" ${cat === "web" ? "selected" : ""}>Websites</option>
              <option value="games" ${cat === "games" ? "selected" : ""}>Games</option>
              <option value="leadership" ${cat === "leadership" ? "selected" : ""}>Leadership &amp; Events</option>
            </select>
          </label>
        </div>
        <label class="field"><span>Custom Summary</span><input type="text" value="${escAttr(ov.summary || r.description)}" data-ov-repo="${escAttr(r.fullName)}" data-ov-k="summary" /></label>
      </div>`;
    })
    .join("");

  wrap.querySelectorAll("[data-repo-visible]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const full = cb.dataset.repoVisible;
      const list = portfolio.githubSync.hiddenRepos || [];
      const filtered = list.filter((x) => x.toLowerCase() !== full.toLowerCase());
      if (!cb.checked) filtered.push(full);
      portfolio.githubSync.hiddenRepos = filtered;
    });
  });

  wrap.querySelectorAll("[data-ov-repo]").forEach((el) => {
    el.addEventListener("input", () => {
      const full = el.dataset.ovRepo;
      portfolio.repoOverrides[full] = portfolio.repoOverrides[full] || {};
      portfolio.repoOverrides[full][el.dataset.ovK] = el.value;
    });
  });
}

function renderManualProjects() {
  const wrap = document.getElementById("manualEditor");
  const list = portfolio.manualProjects || [];
  wrap.innerHTML = list
    .map(
      (p, i) => `
      <div class="item-box">
        <div class="grid-2">
          <label class="field"><span>Title</span><input type="text" value="${escAttr(p.title)}" data-man-k="title" data-idx="${i}" /></label>
          <label class="field">
            <span>Category</span>
            <select data-man-k="category" data-idx="${i}">
              <option value="mobile" ${p.category === "mobile" ? "selected" : ""}>Mobile Apps</option>
              <option value="web" ${p.category === "web" ? "selected" : ""}>Websites</option>
              <option value="games" ${p.category === "games" ? "selected" : ""}>Games</option>
              <option value="leadership" ${p.category === "leadership" ? "selected" : ""}>Leadership &amp; Events</option>
            </select>
          </label>
        </div>
        <div class="grid-2">
          <label class="field"><span>Type Label</span><input type="text" value="${escAttr(p.typeLabel)}" data-man-k="typeLabel" data-idx="${i}" /></label>
          <label class="field"><span>Tech / Stack</span><input type="text" value="${escAttr(p.stack)}" data-man-k="stack" data-idx="${i}" /></label>
        </div>
        <label class="field"><span>Summary</span><textarea rows="2" data-man-k="summary" data-idx="${i}">${escAttr(p.summary)}</textarea></label>
        <label class="field"><span>GitHub Repo URL (optional)</span><input type="url" value="${escAttr(p.repo || "")}" data-man-k="repo" data-idx="${i}" /></label>
        <div><button type="button" class="btn btn-danger btn-sm" data-del-man="${i}">Remove Project</button></div>
      </div>`
    )
    .join("");

  wrap.querySelectorAll("[data-man-k]").forEach((el) => {
    el.addEventListener("input", () => {
      portfolio.manualProjects[el.dataset.idx][el.dataset.manK] = el.value;
    });
  });
  wrap.querySelectorAll("[data-del-man]").forEach((btn) => {
    btn.addEventListener("click", () => {
      portfolio.manualProjects.splice(Number(btn.dataset.delMan), 1);
      renderManualProjects();
    });
  });
}

// Add Buttons
document.getElementById("addHeroMetaBtn").addEventListener("click", () => {
  portfolio.hero.meta.push({ label: "Label", value: "Value" });
  renderHeroMeta();
});
document.getElementById("addExpBtn").addEventListener("click", () => {
  portfolio.experience.unshift({ role: "New Role", date: "Year – Present", org: "Organization", description: "" });
  renderExperience();
});
document.getElementById("addEduBtn").addEventListener("click", () => {
  portfolio.education.push({ school: "Institution", date: "Year – Year", degree: "Program", details: "" });
  renderEducation();
});
document.getElementById("addCertBtn").addEventListener("click", () => {
  portfolio.certifications.unshift({ title: "Certification Title", issuer: "Issuer" });
  renderCerts();
});
document.getElementById("addSkillBtn").addEventListener("click", () => {
  portfolio.skills.push({ group: "New Category", items: "" });
  renderSkills();
});
document.getElementById("addManualBtn").addEventListener("click", () => {
  portfolio.manualProjects.unshift({
    id: `manual-${Date.now()}`,
    category: "mobile",
    typeLabel: "Project",
    stack: "Flutter",
    title: "New Project",
    meta: "Personal Project",
    summary: "",
    description: "",
    highlights: [],
    tags: [],
    repo: ""
  });
  renderManualProjects();
});

function collectStaticFields() {
  portfolio.site.title = document.getElementById("f_siteTitle").value.trim();
  portfolio.site.wordmark = document.getElementById("f_wordmark").value.trim();
  portfolio.hero.kicker = document.getElementById("f_heroKicker").value.trim();
  portfolio.hero.name = document.getElementById("f_heroName").value.trim();
  portfolio.hero.lead = document.getElementById("f_heroLead").value.trim();

  portfolio.contact.lead = document.getElementById("f_contactLead").value.trim();
  portfolio.contact.email = document.getElementById("f_contactEmail").value.trim();
  portfolio.contact.phone = document.getElementById("f_contactPhone").value.trim();
  portfolio.contact.address = document.getElementById("f_contactAddress").value.trim();

  portfolio.githubSync.primaryUsername = document.getElementById("f_ghPrimary").value.trim();
  portfolio.githubSync.autoDiscoverOrgs = document.getElementById("f_ghAutoOrgs").checked;
  portfolio.githubSync.accounts = document
    .getElementById("f_ghAccounts")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  portfolio.githubSync.extraRepos = document
    .getElementById("f_ghExtra")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// --- PUBLISH TO GITHUB ---
document.getElementById("publishBtn").addEventListener("click", async () => {
  collectStaticFields();
  try {
    showToast("Publishing portfolio.json to GitHub...");
    const jsonStr = JSON.stringify(portfolio, null, 2) + "\n";
    await ghCommitFile("data/portfolio.json", utf8ToBase64(jsonStr), "cms: update portfolio content");
    showToast("Published! Live site will refresh in ~30–60 seconds.");
  } catch (err) {
    showToast(err.message);
  }
});

// --- LIVE SYNC GITHUB REPOS FROM BROWSER ---
async function syncGithubReposNow() {
  collectStaticFields();
  const { token } = getGhConfig();
  const headers = { Accept: "application/vnd.github+json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  showToast("Fetching repositories & organizations from GitHub...");
  const primary = portfolio.githubSync.primaryUsername || "JoshEndriga";
  const accounts = [...(portfolio.githubSync.accounts || [primary])];
  const discoveredOrgs = [];

  if (portfolio.githubSync.autoDiscoverOrgs && primary) {
    try {
      const oRes = await fetch(`https://api.github.com/users/${primary}/orgs?per_page=100`, { headers });
      if (oRes.ok) {
        const orgs = await oRes.json();
        orgs.forEach((o) => {
          if (o.login) {
            discoveredOrgs.push(o.login);
            if (!accounts.includes(o.login)) accounts.push(o.login);
          }
        });
      }
    } catch {}
  }

  const seen = {};
  const inferCat = (r) => {
    const lang = (r.language || "").toLowerCase();
    const blob = `${r.name} ${r.description || ""} ${(r.topics || []).join(" ")}`.toLowerCase();
    if (["unity", "godot", "game", "rpg", "arcade", "survival", "bait", "void", "senso", "currency"].some((k) => blob.includes(k)) || ["c#", "gdscript", "lua"].includes(lang)) {
      return ["games", "Game"];
    }
    if (["dart", "kotlin", "java", "swift"].includes(lang) || ["flutter", "android", "mobile", "app"].some((k) => blob.includes(k))) {
      return ["mobile", "Mobile App"];
    }
    return ["web", "Website"];
  };

  for (const acc of accounts) {
    let repos = null;
    for (const url of [
      `https://api.github.com/orgs/${acc}/repos?type=public&per_page=100&sort=updated`,
      `https://api.github.com/users/${acc}/repos?type=owner&per_page=100&sort=updated`
    ]) {
      try {
        const res = await fetch(url, { headers });
        if (res.ok) {
          repos = await res.json();
          if (Array.isArray(repos)) break;
        }
      } catch {}
    }
    if (!repos) continue;
    for (const r of repos) {
      if (r.private || r.fork || r.archived) continue;
      const [category, typeLabel] = inferCat(r);
      const lang = r.language || "Repository";
      seen[r.full_name] = {
        fullName: r.full_name,
        owner: r.owner.login,
        name: r.name,
        title: r.name.replace(/[-_]/g, " "),
        category,
        typeLabel,
        stack: lang,
        description: r.description || `Open-source ${lang} repository under ${r.owner.login}.`,
        url: r.html_url,
        homepage: r.homepage || "",
        stars: r.stargazers_count || 0,
        updatedAt: r.pushed_at || r.updated_at || "",
        tags: [lang, ...(r.topics || []).slice(0, 3)]
      };
    }
  }

  for (const full of portfolio.githubSync.extraRepos || []) {
    if (seen[full]) continue;
    try {
      const res = await fetch(`https://api.github.com/repos/${full}`, { headers });
      if (res.ok) {
        const r = await res.json();
        if (!r.private) {
          const [category, typeLabel] = inferCat(r);
          const lang = r.language || "Repository";
          seen[r.full_name] = {
            fullName: r.full_name,
            owner: r.owner.login,
            name: r.name,
            title: r.name.replace(/[-_]/g, " "),
            category,
            typeLabel,
            stack: lang,
            description: r.description || `Open-source ${lang} repository under ${r.owner.login}.`,
            url: r.html_url,
            homepage: r.homepage || "",
            stars: r.stargazers_count || 0,
            updatedAt: r.pushed_at || r.updated_at || "",
            tags: [lang, ...(r.topics || []).slice(0, 3)]
          };
        }
      }
    } catch {}
  }

  githubData = {
    syncedAt: new Date().toISOString(),
    accounts,
    discoveredOrgs,
    repos: Object.values(seen).sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
  };

  renderGithubRepos();

  if (token) {
    try {
      await ghCommitFile(
        "data/github-repos.json",
        utf8ToBase64(JSON.stringify(githubData, null, 2) + "\n"),
        "cms: sync GitHub repositories"
      );
      showToast(`Synced & published ${githubData.repos.length} public repos!`);
    } catch (err) {
      showToast(`Fetched ${githubData.repos.length} repos, but publish failed: ${err.message}`);
    }
  } else {
    showToast(`Fetched ${githubData.repos.length} repos! Add your GitHub token to publish.`);
  }
}

document.getElementById("syncGithubBtn").addEventListener("click", syncGithubReposNow);
document.getElementById("syncGithubBtn2").addEventListener("click", syncGithubReposNow);

// --- DOCUMENT UPLOADS ---
const DOC_MAP = {
  resumePdf: { input: "uploadResumePdf", path: "assets/docs/Rowell_Joshua_Endriga_Resume.pdf" },
  resumeDocx: { input: "uploadResumeDocx", path: "assets/docs/Rowell_Joshua_Endriga_Resume.docx" },
  cvPdf: { input: "uploadCvPdf", path: "assets/docs/Rowell_Joshua_Endriga_CV.pdf" },
  cvDocx: { input: "uploadCvDocx", path: "assets/docs/Rowell_Joshua_Endriga_CV.docx" }
};

document.querySelectorAll("[data-upload]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const cfg = DOC_MAP[btn.dataset.upload];
    const file = document.getElementById(cfg.input).files[0];
    if (!file) {
      showToast("Please choose a file first.");
      return;
    }
    try {
      showToast(`Uploading ${file.name}...`);
      const b64 = await fileToBase64(file);
      await ghCommitFile(cfg.path, b64, `cms: update ${cfg.path}`);
      showToast(`Uploaded ${file.name} successfully!`);
    } catch (err) {
      showToast(err.message);
    }
  });
});

// --- GITHUB TOKEN SETTINGS ---
document.getElementById("saveTokenBtn").addEventListener("click", async () => {
  const repo = document.getElementById("f_ghRepo").value.trim() || "JoshEndriga/Portfolio";
  const branch = document.getElementById("f_ghBranch").value.trim() || "main";
  const token = document.getElementById("f_ghToken").value.trim();
  if (!token) {
    showToast("Please paste a GitHub Personal Access Token.");
    return;
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
    });
    if (!res.ok) throw new Error("Token could not access repository. Check repo name and permissions.");
    localStorage.setItem(REPO_KEY, repo);
    localStorage.setItem(BRANCH_KEY, branch);
    localStorage.setItem(TOKEN_KEY, token);
    updateGhBadge();
    showToast("GitHub token verified & saved locally!");
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById("clearTokenBtn").addEventListener("click", () => {
  localStorage.removeItem(TOKEN_KEY);
  document.getElementById("f_ghToken").value = "";
  updateGhBadge();
  showToast("Token cleared from this browser.");
});

document.getElementById("downloadJsonBtn").addEventListener("click", () => {
  collectStaticFields();
  const blob = new Blob([JSON.stringify(portfolio, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portfolio.json";
  a.click();
  URL.revokeObjectURL(url);
});

// --- CHANGE USERNAME & PASSWORD ---
document.getElementById("changeAuthForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const curPass = document.getElementById("authCurrentPass").value;
  const newUser = document.getElementById("authNewUser").value.trim();
  const newPass = document.getElementById("authNewPass").value;
  const confirmPass = document.getElementById("authConfirmPass").value;

  if (newPass !== confirmPass) {
    showToast("New passwords do not match.");
    return;
  }
  const valid = await verifyCredentials(authConfig.username, curPass);
  if (!valid) {
    showToast("Current password is incorrect.");
    return;
  }

  const newSalt = `rp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const newHash = await sha256Hex(`${newSalt}:${newUser}:${newPass}`);
  const nextAuth = {
    username: newUser,
    salt: newSalt,
    hash: newHash,
    updatedAt: new Date().toISOString()
  };

  authConfig = nextAuth;
  localStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(nextAuth));
  document.getElementById("changeAuthForm").reset();
  document.getElementById("authNewUser").value = newUser;

  if (getGhConfig().token) {
    try {
      await ghCommitFile(
        "data/admin-auth.json",
        utf8ToBase64(JSON.stringify(nextAuth, null, 2) + "\n"),
        "cms: update admin login credentials"
      );
      showToast("Username & password updated and published to GitHub!");
    } catch (err) {
      showToast(`Saved locally, but GitHub publish failed: ${err.message}`);
    }
  } else {
    showToast("Updated in this browser! Add your GitHub token to sync across devices.");
  }
});

// --- BOOT ---
(async function boot() {
  await loadAuthConfig();
  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    await openDashboard();
  }
})();
