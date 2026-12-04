// Digital Saathi - Interactive Workspace Logic

(function () {
  const LANG_KEY = "dsLang";
  const COMPLETED_KEY = "dsCompletedLessons";
  const WORKSHOPS_KEY = "dsWorkshopsJoined";
  const REQUESTS_KEY = "dsCommunityRequests";

  let currentLang = localStorage.getItem(LANG_KEY) || "en";
  if (!DS_I18N[currentLang]) currentLang = "en";

  let activePanel = "overview";
  let skillCategory = "all";
  let quizIndex = 0;
  let quizAnswered = false;

  const totalLessons = LITERACY_LESSONS.length + PAYMENT_LESSONS.length + CYBER_LESSONS.length;

  // DOM References
  const sidebar = document.getElementById("sidebar");
  const mobileNavToggle = document.getElementById("mobileNavToggle");
  const progressBarFill = document.getElementById("progressBarFill");
  const progressCount = document.getElementById("progressCount");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  const literacyList = document.getElementById("literacyList");
  const paymentsList = document.getElementById("paymentsList");
  const cyberList = document.getElementById("cyberList");
  const skillsGrid = document.getElementById("skillsGrid");
  const skillFilters = document.getElementById("skillFilters");

  const upiQuizPrompt = document.getElementById("upiQuizPrompt");
  const upiSafeBtn = document.getElementById("upiSafeBtn");
  const upiRiskyBtn = document.getElementById("upiRiskyBtn");
  const upiQuizFeedback = document.getElementById("upiQuizFeedback");

  const pwPracticeInput = document.getElementById("pwPracticeInput");
  const pwMeterFill = document.getElementById("pwMeterFill");
  const pwStatusMsg = document.getElementById("pwStatusMsg");

  const workshopsGrid = document.getElementById("workshopsGrid");
  const communityForm = document.getElementById("communityForm");
  const commSavedMsg = document.getElementById("commSavedMsg");
  const requestsList = document.getElementById("requestsList");
  const clearRequestsBtn = document.getElementById("clearRequestsBtn");

  function t(key) {
    return (DS_I18N[currentLang] && DS_I18N[currentLang][key]) || DS_I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage errors
    }
  }

  // ==================== TRANSLATIONS ====================
  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = `${t("brandName")} — ${t("topicTag")}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (DS_I18N[currentLang][key]) {
        el.textContent = DS_I18N[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (DS_I18N[currentLang][key]) {
        el.setAttribute("placeholder", DS_I18N[currentLang][key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });
  }

  // ==================== PROGRESS TRACKER ====================
  function getCompletedIds() {
    const arr = loadJson(COMPLETED_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function updateProgressUI() {
    const done = getCompletedIds().length;
    const pct = Math.round((done / totalLessons) * 100);
    progressBarFill.style.width = `${pct}%`;
    progressCount.textContent = `${done} / ${totalLessons}`;
  }

  function toggleLessonDone(id) {
    const list = getCompletedIds();
    const idx = list.indexOf(id);
    if (idx === -1) {
      list.push(id);
    } else {
      list.splice(idx, 1);
    }
    saveJson(COMPLETED_KEY, list);
    updateProgressUI();
    renderLessonModules();
  }

  function renderLessonStack(container, items) {
    const completed = getCompletedIds();
    container.innerHTML = items
      .map((item) => {
        const isDone = completed.includes(item.id);
        const steps = item.steps[currentLang] || item.steps.en;
        return `
        <article class="card">
          <div class="card-header-row">
            <span class="badge">${escapeHtml(item.badge[currentLang])}</span>
            <button type="button" class="btn ${isDone ? "btn-learned" : "btn-outline"} mark-lesson-btn" data-lesson-id="${escapeHtml(item.id)}" style="padding: 6px 12px; font-size: 0.82rem;">
              ${escapeHtml(isDone ? t("btnLearned") : t("btnMarkLearned"))}
            </button>
          </div>
          <h3>${escapeHtml(item.title[currentLang])}</h3>
          <p>${escapeHtml(item.summary[currentLang])}</p>
          <div>
            <strong style="font-size:0.84rem; color:var(--sidebar);">${escapeHtml(t("labelSteps"))}:</strong>
            <ol class="steps-list">
              ${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ol>
          </div>
          <div class="tip-strip">
            <strong>${escapeHtml(t("labelKeyTip"))}:</strong> ${escapeHtml(item.tip[currentLang])}
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderLessonModules() {
    renderLessonStack(literacyList, LITERACY_LESSONS);
    renderLessonStack(paymentsList, PAYMENT_LESSONS);
    renderLessonStack(cyberList, CYBER_LESSONS);
  }

  // ==================== UPI QUIZ ====================
  function renderUpiQuiz() {
    const current = UPI_QUIZ[quizIndex];
    upiQuizPrompt.textContent = `${quizIndex + 1}/${UPI_QUIZ.length}: ${current.q[currentLang]}`;
    upiSafeBtn.disabled = quizAnswered;
    upiRiskyBtn.disabled = quizAnswered;
    if (!quizAnswered) {
      upiQuizFeedback.style.display = "none";
      upiQuizFeedback.innerHTML = "";
    }
  }

  function answerUpiQuiz(userSaysSafe) {
    if (quizAnswered) return;
    quizAnswered = true;
    const current = UPI_QUIZ[quizIndex];
    const correct = userSaysSafe === current.isSafe;
    const isLast = quizIndex >= UPI_QUIZ.length - 1;

    upiSafeBtn.disabled = true;
    upiRiskyBtn.disabled = true;

    upiQuizFeedback.className = `quiz-feedback ${correct ? "ok" : "bad"}`;
    upiQuizFeedback.style.display = "block";
    upiQuizFeedback.innerHTML = `
      <p style="margin:0 0 10px; color:inherit;">${escapeHtml(current.explain[currentLang])}</p>
      <button type="button" class="btn btn-teal" id="upiQuizNextBtn" style="padding: 7px 14px; font-size: 0.84rem;">
        ${escapeHtml(isLast ? t("quizRestartBtn") : t("quizNextBtn"))}
      </button>
    `;

    document.getElementById("upiQuizNextBtn").addEventListener("click", () => {
      quizIndex = isLast ? 0 : quizIndex + 1;
      quizAnswered = false;
      renderUpiQuiz();
    });
  }

  // ==================== SKILLS ====================
  function renderSkills() {
    const filtered =
      skillCategory === "all"
        ? SKILL_RESOURCES
        : SKILL_RESOURCES.filter((s) => s.category === skillCategory);

    skillsGrid.innerHTML = filtered
      .map((item) => {
        const topics = item.topics[currentLang] || item.topics.en;
        return `
        <article class="card">
          <span class="badge teal">${escapeHtml(item.category.toUpperCase())}</span>
          <h3>${escapeHtml(item.title[currentLang])}</h3>
          <p>${escapeHtml(item.desc[currentLang])}</p>
          <div class="topic-chips">
            ${topics.map((tp) => `<span class="topic-chip">${escapeHtml(tp)}</span>`).join("")}
          </div>
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-teal" style="margin-top:auto;">
            ${escapeHtml(t("btnVisitResource"))}
          </a>
        </article>
      `;
      })
      .join("");
  }

  // ==================== PASSWORD STRENGTH CHECKER ====================
  function evaluatePassword() {
    const val = pwPracticeInput.value;
    if (!val) {
      pwMeterFill.style.width = "0%";
      pwStatusMsg.textContent = t("pwEmpty");
      pwStatusMsg.style.color = "var(--text-muted)";
      return;
    }

    let score = 0;
    if (val.length >= 8) score += 1;
    if (val.length >= 11) score += 1;
    if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score += 1;
    if (/\d/.test(val)) score += 1;
    if (/[^A-Za-z0-9]/.test(val)) score += 1;

    if (score <= 2) {
      pwMeterFill.style.width = "35%";
      pwMeterFill.style.background = "#dc2626";
      pwStatusMsg.textContent = t("pwWeak");
      pwStatusMsg.style.color = "#b91c1c";
    } else if (score <= 4) {
      pwMeterFill.style.width = "70%";
      pwMeterFill.style.background = "#d97706";
      pwStatusMsg.textContent = t("pwMedium");
      pwStatusMsg.style.color = "#b45309";
    } else {
      pwMeterFill.style.width = "100%";
      pwMeterFill.style.background = "#15803d";
      pwStatusMsg.textContent = t("pwStrong");
      pwStatusMsg.style.color = "#15803d";
    }
  }

  // ==================== COMMUNITY WORKSHOPS & VOLUNTEER REQUESTS ====================
  function renderWorkshops() {
    const joined = loadJson(WORKSHOPS_KEY, []);
    workshopsGrid.innerHTML = WORKSHOPS_DATA.map((ws) => {
      const isJoined = Array.isArray(joined) && joined.includes(ws.id);
      return `
        <article class="card">
          <span class="badge">${escapeHtml(ws.level[currentLang])}</span>
          <h3>${escapeHtml(ws.title[currentLang])}</h3>
          <p>${escapeHtml(ws.schedule[currentLang])}</p>
          <button type="button" class="btn ${isJoined ? "btn-learned" : "btn-outline"} join-ws-btn" data-ws-id="${escapeHtml(ws.id)}" style="margin-top:auto;">
            ${escapeHtml(isJoined ? t("btnJoinedWorkshop") : t("btnJoinWorkshop"))}
          </button>
        </article>
      `;
    }).join("");
  }

  function getDefaultRequests() {
    return [
      {
        role: "volunteer",
        name: "P. Kulkarni",
        area: "Kothrud Community Centre",
        topicKey: "topicSmartphone",
        lang: "Marathi"
      },
      {
        role: "learner",
        name: "R. Patil",
        area: "Karad Gram Kendra",
        topicKey: "topicUpi",
        lang: "Marathi"
      }
    ];
  }

  function loadRequests() {
    const raw = localStorage.getItem(REQUESTS_KEY);
    if (raw === null) {
      const defaults = getDefaultRequests();
      saveJson(REQUESTS_KEY, defaults);
      return defaults;
    }
    const parsed = loadJson(REQUESTS_KEY, []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function renderRequests() {
    const list = loadRequests();
    if (list.length === 0) {
      requestsList.innerHTML = `<p style="color:var(--text-muted);">${escapeHtml(t("requestsEmpty"))}</p>`;
      return;
    }

    requestsList.innerHTML = list
      .map(
        (req) => `
      <div class="request-item">
        <span class="badge ${req.role === "volunteer" ? "teal" : ""}" style="margin-bottom:6px;">
          ${escapeHtml(req.role === "volunteer" ? t("roleVolunteer") : t("roleLearner"))}
        </span>
        <div style="font-weight:800; color:var(--sidebar);">${escapeHtml(req.name)}</div>
        <div style="font-size:0.84rem; color:var(--text-muted);">
          ${escapeHtml(req.area)} • ${escapeHtml(t(req.topicKey))} • ${escapeHtml(req.lang)}
        </div>
      </div>
    `
      )
      .join("");
  }

  // ==================== PANEL NAVIGATION ====================
  function switchPanel(panelId) {
    activePanel = panelId;
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${panelId}`);
    });
    document.querySelectorAll(".side-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-panel") === panelId);
    });
    sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAll() {
    applyTranslations();
    updateProgressUI();
    renderLessonModules();
    renderUpiQuiz();
    renderSkills();
    evaluatePassword();
    renderWorkshops();
    renderRequests();
  }

  // ==================== EVENTS ====================
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (!DS_I18N[lang]) return;
      currentLang = lang;
      localStorage.setItem(LANG_KEY, lang);
      quizAnswered = false;
      renderAll();
    });
  });

  document.querySelectorAll("[data-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPanel(btn.getAttribute("data-panel"));
    });
  });

  mobileNavToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    const markBtn = e.target.closest(".mark-lesson-btn");
    if (markBtn) {
      toggleLessonDone(markBtn.getAttribute("data-lesson-id"));
      return;
    }

    const wsBtn = e.target.closest(".join-ws-btn");
    if (wsBtn) {
      const id = wsBtn.getAttribute("data-ws-id");
      const joined = loadJson(WORKSHOPS_KEY, []);
      const idx = joined.indexOf(id);
      if (idx === -1) joined.push(id);
      else joined.splice(idx, 1);
      saveJson(WORKSHOPS_KEY, joined);
      renderWorkshops();
    }
  });

  resetProgressBtn.addEventListener("click", () => {
    saveJson(COMPLETED_KEY, []);
    updateProgressUI();
    renderLessonModules();
  });

  upiSafeBtn.addEventListener("click", () => answerUpiQuiz(true));
  upiRiskyBtn.addEventListener("click", () => answerUpiQuiz(false));

  skillFilters.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-skill-cat]");
    if (!pill) return;
    skillCategory = pill.getAttribute("data-skill-cat");
    skillFilters.querySelectorAll(".filter-pill").forEach((el) => el.classList.toggle("active", el === pill));
    renderSkills();
  });

  pwPracticeInput.addEventListener("input", evaluatePassword);

  communityForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = {
      role: document.getElementById("commRole").value,
      name: document.getElementById("commName").value.trim(),
      area: document.getElementById("commArea").value.trim(),
      topicKey: document.getElementById("commTopic").value,
      lang: document.getElementById("commLang").value
    };
    const list = loadRequests();
    list.unshift(item);
    saveJson(REQUESTS_KEY, list);
    renderRequests();
    commSavedMsg.classList.add("visible");
    communityForm.reset();
  });

  clearRequestsBtn.addEventListener("click", () => {
    saveJson(REQUESTS_KEY, []);
    commSavedMsg.classList.remove("visible");
    renderRequests();
  });

  // Init
  renderAll();
})();
