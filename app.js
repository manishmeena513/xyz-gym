(function () {
  "use strict";

  const baseConfig = window.GYM_CONFIG;
  const params = new URLSearchParams(window.location.search);

  const state = {
    brand: Object.assign({}, baseConfig.brand),
    filter: "all",
    day: "Mon",
    billing: "monthly",
  };

  // Optional URL overrides for sharing customized links
  ["name", "subname", "city", "address", "phone", "accent", "currency"].forEach((key) => {
    const val = params.get(key);
    if (val) state.brand[key] = val;
  });

  function sanitizeDigits(phone) {
    return String(phone || "").replace(/[^\d]/g, "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyAccent(hex) {
    const preset = baseConfig.presets.find((p) => p.hex.toLowerCase() === String(hex).toLowerCase());
    const ink = preset ? preset.ink : "#FFFFFF";
    const onDark = preset ? preset.onDark : "#F28336";
    document.documentElement.style.setProperty("--accent", hex);
    document.documentElement.style.setProperty("--accent-on-dark", onDark);
    document.documentElement.style.setProperty("--accent-ink", ink);
    document.documentElement.style.setProperty("--accent-tint-dark", hexToRgba(onDark, 0.14));
    document.documentElement.style.setProperty("--accent-tint-light", hexToRgba(hex, 0.09));
  }

  function hexToRgba(hex, alpha) {
    const cleaned = String(hex).replace("#", "");
    if (cleaned.length !== 6) return `rgba(200,90,23,${alpha})`;
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function applyBrandBindings() {
    document.title = `${state.brand.name} ${state.brand.subname} | Strength, Conditioning & Recovery`;
    applyAccent(state.brand.accent);

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (state.brand[key] !== undefined) {
        el.textContent = state.brand[key];
      }
    });

    const telDigits = sanitizeDigits(state.brand.phone);
    const waDigits = sanitizeDigits(state.brand.whatsapp || state.brand.phone);

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const type = el.getAttribute("data-bind-href");
      if (type === "tel") el.setAttribute("href", `tel:+${telDigits}`);
      if (type === "email") el.setAttribute("href", `mailto:${state.brand.email}`);
      if (type === "whatsapp") {
        const text = encodeURIComponent(`Hi ${state.brand.name}, I would like to book a free 3-day trial pass.`);
        el.setAttribute("href", `https://wa.me/${waDigits}?text=${text}`);
      }
    });
  }

  function formatPrice(plan) {
    const isAnnual = state.billing === "annual";
    const factor = isAnnual ? 0.8 : 1;
    if (state.brand.currency === "USD") {
      const amount = Math.round(plan.priceMonthlyUSD * factor);
      return `$${amount.toLocaleString("en-US")}`;
    }
    const amount = Math.round((plan.priceMonthlyINR * factor) / 10) * 10;
    return `\u20B9${amount.toLocaleString("en-IN")}`;
  }

  function renderStats() {
    const host = document.getElementById("stats-grid");
    if (!host) return;
    host.innerHTML = baseConfig.stats
      .map(
        (s) => `
        <div class="fact-cell">
          <div class="fact-cell__value">${escapeHtml(s.value)}</div>
          <div class="fact-cell__label">${escapeHtml(s.label)}</div>
        </div>`
      )
      .join("");
  }

  function renderPrograms() {
    const host = document.getElementById("programs-stack");
    if (!host) return;
    const list =
      state.filter === "all"
        ? baseConfig.programs
        : baseConfig.programs.filter((p) => p.category === state.filter);

    host.innerHTML = list
      .map(
        (p, idx) => `
        <article class="program-spread ${idx % 2 === 1 ? "program-spread--reverse" : ""}">
          <div class="program-spread__media">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" width="800" height="600" />
          </div>
          <div class="program-spread__body">
            <span class="program-spread__tag">${escapeHtml(p.tag)}</span>
            <h3 class="program-spread__title">${escapeHtml(p.title)}</h3>
            <p class="program-spread__desc">${escapeHtml(p.description)}</p>
            <div class="program-spread__specs">
              <div>Duration<strong>${escapeHtml(p.duration)}</strong></div>
              <div>Level<strong>${escapeHtml(p.intensity)}</strong></div>
            </div>
            <button type="button" class="btn btn--outline-dark btn--sm" data-open-trial="${escapeHtml(p.title)}">Try This Session</button>
          </div>
        </article>`
      )
      .join("");

    bindTrialTriggers(host);
  }

  function renderStandards() {
    const host = document.getElementById("standards-list");
    if (!host) return;
    host.innerHTML = baseConfig.standards
      .map(
        (item) => `
        <div class="standard-row">
          <h3 class="standard-row__title">${escapeHtml(item.title)}</h3>
          <p class="standard-row__text">${escapeHtml(item.text)}</p>
        </div>`
      )
      .join("");
  }

  function renderSchedule() {
    const tabsHost = document.getElementById("day-tabs");
    const listHost = document.getElementById("schedule-list");
    if (!tabsHost || !listHost) return;

    const days = Object.keys(baseConfig.schedule);
    tabsHost.innerHTML = days
      .map(
        (d) =>
          `<button type="button" class="day-tab ${d === state.day ? "is-active" : ""}" role="tab" aria-selected="${d === state.day}" data-day="${d}">${d}</button>`
      )
      .join("");

    tabsHost.querySelectorAll(".day-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.day = btn.getAttribute("data-day");
        renderSchedule();
      });
    });

    const classes = baseConfig.schedule[state.day] || [];
    listHost.innerHTML = classes
      .map(
        (c) => `
        <div class="schedule-row">
          <div class="schedule-row__time">${escapeHtml(c.time)}</div>
          <div class="schedule-row__main">
            <div class="schedule-row__title">${escapeHtml(c.title)}</div>
            <div class="schedule-row__studio">${escapeHtml(c.studio)} <span class="schedule-row__sep" aria-hidden="true">|</span> <span class="schedule-row__coach-inline">${escapeHtml(c.coach)}</span></div>
          </div>
          <div class="schedule-row__coach">${escapeHtml(c.coach)}</div>
          <div class="schedule-row__level-wrap">
            <span class="level-tag ${c.level === "High Output" ? "level-tag--high" : ""}">${escapeHtml(c.level)}</span>
          </div>
          <button type="button" class="btn btn--outline-light btn--sm schedule-row__cta" data-open-trial="${escapeHtml(state.day + " " + c.time + " " + c.title)}">Reserve</button>
        </div>`
      )
      .join("");

    bindTrialTriggers(listHost);
  }

  function renderCoaches() {
    const host = document.getElementById("coaches-grid");
    if (!host) return;
    host.innerHTML = baseConfig.coaches
      .map(
        (c) => `
        <article class="coach-panel">
          <div class="coach-panel__slot">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" />
              <circle cx="9" cy="10" r="2" />
              <path d="M21 16l-5-5L5 20" />
            </svg>
            <span>${escapeHtml(c.slotLabel)}</span>
          </div>
          <div class="coach-panel__body">
            <div class="coach-panel__role">${escapeHtml(c.role)}</div>
            <h3 class="coach-panel__name">${escapeHtml(c.name)}</h3>
            <p class="coach-panel__creds">${escapeHtml(c.credentials)}</p>
            <p class="coach-panel__bio">${escapeHtml(c.bio)}</p>
          </div>
        </article>`
      )
      .join("");
  }

  function renderPlans() {
    const host = document.getElementById("membership-ledger");
    if (!host) return;
    const periodLabel = state.billing === "annual" ? "per month, billed annually" : "per month";
    host.innerHTML = baseConfig.plans
      .map(
        (p) => `
        <div class="tier-row ${p.featured ? "tier-row--featured" : ""}">
          <div>
            <h3 class="tier-row__name">${escapeHtml(p.name)}</h3>
            <div class="tier-row__audience">${escapeHtml(p.audience)}</div>
          </div>
          <p class="tier-row__included">${escapeHtml(p.included)}</p>
          <div class="tier-row__price">
            ${formatPrice(p)}
            <span class="tier-row__period">${periodLabel}</span>
          </div>
          <div>
            <button type="button" class="btn ${p.featured ? "btn--primary" : "btn--outline-light"} btn--sm" data-open-trial="${escapeHtml(p.name + " Membership (" + state.billing + ")")}">${escapeHtml(p.cta)}</button>
          </div>
        </div>`
      )
      .join("");

    bindTrialTriggers(host);
  }

  function renderFaqs() {
    const host = document.getElementById("faq-list");
    if (!host) return;
    host.innerHTML = baseConfig.faqs
      .map(
        (f, i) => `
        <div class="faq-item ${i === 0 ? "is-open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${i === 0}" aria-controls="faq-panel-${i}">
            <span>${escapeHtml(f.q)}</span>
            <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <div class="faq-panel" id="faq-panel-${i}">
            <div class="faq-panel__inner"><p>${escapeHtml(f.a)}</p></div>
          </div>
        </div>`
      )
      .join("");

    host.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // Modal controls
  const modal = document.getElementById("trial-modal");
  const trialForm = document.getElementById("trial-form");
  const trialFormView = document.getElementById("trial-form-view");
  const trialSuccessView = document.getElementById("trial-success-view");
  const trialInterest = document.getElementById("trial-interest");
  const trialSub = document.getElementById("trial-modal-sub");
  const trialError = document.getElementById("trial-error");

  function openTrial(label) {
    const chosen = label || "Free 3-Day Trial Pass";
    trialInterest.value = chosen;
    trialSub.textContent = `Selected: ${chosen}`;
    trialError.style.display = "none";
    trialFormView.classList.remove("is-hidden");
    trialSuccessView.classList.add("is-hidden");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("visitor-name").focus();
  }

  function closeTrial() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function bindTrialTriggers(scope) {
    (scope || document).querySelectorAll("[data-open-trial]").forEach((btn) => {
      if (btn.dataset.trialBound) return;
      btn.dataset.trialBound = "1";
      btn.addEventListener("click", () => {
        closeMobileMenu();
        openTrial(btn.getAttribute("data-open-trial"));
      });
    });
  }

  document.getElementById("trial-close").addEventListener("click", closeTrial);
  document.getElementById("trial-done").addEventListener("click", closeTrial);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeTrial();
  });

  trialForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitor-name").value.trim();
    const phone = document.getElementById("visitor-phone").value.trim();
    const slot = document.getElementById("visitor-slot").value;
    const interest = trialInterest.value;

    if (!name || sanitizeDigits(phone).length < 7) {
      trialError.textContent = "Please enter your name and a valid phone number so the desk can confirm.";
      trialError.style.display = "block";
      return;
    }

    trialError.style.display = "none";
    const waDigits = sanitizeDigits(state.brand.whatsapp || state.brand.phone);
    const msg = encodeURIComponent(
      `Hi ${state.brand.name}, my name is ${name}. I would like to claim: ${interest}. Preferred time: ${slot}. Phone: ${phone}.`
    );
    document.getElementById("trial-wa-link").setAttribute("href", `https://wa.me/${waDigits}?text=${msg}`);
    document.getElementById("trial-success-text").textContent =
      `Thanks, ${name}. Your details for ${interest} (${slot}) are ready to send straight to the club front desk.`;

    trialFormView.classList.add("is-hidden");
    trialSuccessView.classList.remove("is-hidden");
    trialForm.reset();
  });

  // Mobile Menu
  const mobileNav = document.getElementById("mobile-nav");
  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");

  function openMobileMenu() {
    mobileNav.classList.add("is-open");
    menuOpen.setAttribute("aria-expanded", "true");
  }

  function closeMobileMenu() {
    mobileNav.classList.remove("is-open");
    menuOpen.setAttribute("aria-expanded", "false");
  }

  menuOpen.addEventListener("click", openMobileMenu);
  menuClose.addEventListener("click", closeMobileMenu);
  mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileMenu));

  // Escape closes overlays
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeTrial();
      closeMobileMenu();
    }
  });

  // Program Filter Tabs
  document.querySelectorAll("#program-filters .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.getAttribute("data-filter");
      document.querySelectorAll("#program-filters .chip").forEach((c) => {
        const active = c === btn;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", String(active));
      });
      renderPrograms();
    });
  });

  // Billing Toggle
  document.querySelectorAll(".billing-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.billing = btn.getAttribute("data-billing");
      document.querySelectorAll(".billing-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderPlans();
    });
  });

  // Initial Paint
  document.getElementById("year").textContent = String(new Date().getFullYear());
  applyBrandBindings();
  renderStats();
  renderPrograms();
  renderStandards();
  renderSchedule();
  renderCoaches();
  renderPlans();
  renderFaqs();
  bindTrialTriggers(document);
})();
